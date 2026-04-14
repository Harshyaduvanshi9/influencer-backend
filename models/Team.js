import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  name: String,
  role: String, // Founder / Co-Founder / Team
  image: String,
  bio: String
});

export default mongoose.model("Team", teamSchema);