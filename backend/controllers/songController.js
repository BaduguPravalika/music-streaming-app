const Song = require("../models/Song");

exports.uploadSong = async (req, res) => {
  try {
    const song = await Song.create({
      title: req.body.title,
      artist: req.body.artist,
      audio: req.file.path,
    });

    res.status(201).json(song);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSongs = async (req, res) => {
  try {
    const songs = await Song.find();
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};