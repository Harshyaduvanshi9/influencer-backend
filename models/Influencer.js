import mongoose from "mongoose";

const influencerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  platform: String,
  followers: Number,
  category: String,
  bio: String,
  slug: { type: String, unique: true },
  image: String,
  youtube: String,
instagram: String,
views: { type: Number, default: 0 },
price: Number,
}, { timestamps: true });

export default mongoose.model("Influencer", influencerSchema);