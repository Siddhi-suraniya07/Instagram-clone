const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const multer = require("multer");
const path = require("path");
const {
  createPost,
  likePost,
  commentOnPost,
  unlikePost,
  getFeed
} = require("../controllers/postController");

const { getPostById } = require("../controllers/postController");

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder to save images
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/", authMiddleware, upload.single("image"), createPost);
router.post("/:id/like", authMiddleware, likePost);
router.post("/:id/unlike", authMiddleware, unlikePost);
router.post("/:id/comment", authMiddleware, commentOnPost);
router.get("/feed", authMiddleware, getFeed);
router.get("/:id", authMiddleware, getPostById);

module.exports = router;
