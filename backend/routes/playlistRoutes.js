const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  createPlaylist,
  addSongToPlaylist,
} = require("../controllers/playlistController");

router.post("/", auth, createPlaylist);

router.put("/:id", auth, addSongToPlaylist);

module.exports = router;