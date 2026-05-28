const express = require("express");
const multer = require("multer");
const router = express.Router();

const {
  uploadSong,
  getSongs,
} = require("../controllers/songController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/upload", upload.single("audio"), uploadSong);
router.get("/", getSongs);

module.exports = router;