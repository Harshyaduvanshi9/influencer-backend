import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Lead from "./models/Lead.js";
import Influencer from "./models/Influencer.js";
import Team from "./models/Team.js";

dotenv.config();

const app = express();

// ✅ Middleware
app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* ================================
   ✅ CREATE INFLUENCER (FIXED)
================================ */
app.post("/api/influencers", async (req, res) => {
  try {
    const {
      name,
      platform,
      followers,
      category,
      bio,
      image,
      youtube,
      instagram,
      price
    } = req.body;

    const slug = name.toLowerCase().replace(/ /g, "-");

    const influencer = new Influencer({
      name,
      platform,
      followers,
      category,
      bio,
      image,
      youtube,
      instagram,
      price: Number(price), // ✅ FIXED
      slug
    });

    await influencer.save();
    res.status(201).json(influencer);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================================
   ✅ GET ALL INFLUENCERS
================================ */
app.get("/api/influencers", async (req, res) => {
  try {
    const data = await Influencer.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/api/influencers/:id", async (req, res) => {
  try {
    const updated = await Influencer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
});

app.delete("/api/influencers/:id", async (req, res) => {
  try {
    await Influencer.findByIdAndDelete(req.params.id);
    res.json({ message: "Influencer deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* ================================
   ✅ GET SINGLE + INCREMENT VIEWS
================================ */
app.get("/api/influencers/:slug", async (req, res) => {
  try {
    const influencer = await Influencer.findOne({ slug: req.params.slug });

    if (!influencer) {
      return res.status(404).json({ message: "Influencer not found" });
    }

    // 👁️ Increase views
    influencer.views += 1;
    await influencer.save();

    res.json(influencer);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================================
   📩 LEADS
================================ */
app.post("/api/leads", async (req, res) => {
  try {
    const lead = new Lead(req.body);
    await lead.save();
    res.json({ message: "Lead saved" });
  } catch (err) {
    res.status(500).json(err);
  }
});

app.get("/api/leads", async (req, res) => {
  const data = await Lead.find().sort({ createdAt: -1 });
  res.json(data);
});

/* ================================
   🔐 LOGIN
================================ */
app.post("/api/login", (req, res) => {
  const username = req.body.username.trim();
  const password = req.body.password.trim();

  if (username === "admin" && password === "12345") {
    return res.json({ token: "admin-token" });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

/* ================================
   🚀 SERVER
================================ */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// ➕ Add team member
app.post("/api/team", async (req, res) => {
  try {
    const member = new Team(req.body);
    await member.save();
    res.json(member);
  } catch (err) {
    res.status(500).json(err);
  }
});

// 📥 Get all team members
app.get("/api/team", async (req, res) => {
  const data = await Team.find().sort({ createdAt: -1 });
  res.json(data);
});

// ❌ Delete team member
app.delete("/api/team/:id", async (req, res) => {
  await Team.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ✏️ Update team member
app.put("/api/team/:id", async (req, res) => {
  try {
    const updated = await Team.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json(err);
  }
});