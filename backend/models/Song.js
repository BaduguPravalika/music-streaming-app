const mongoose = require("mongoose");

const songSchema = new mongoose.Schema(
  {
    title: String,
    artist: String,
    audio: String,
    coverImage: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Song", songSchema);