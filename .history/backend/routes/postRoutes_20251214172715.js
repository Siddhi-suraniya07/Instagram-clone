const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  createPost,
  likePost,
  commentOnPost,
  unlikePost,
  getFeed,
  getAllPosts,
  getPostById,
} = require("../controllers/postController");

// Create post expects JSON { caption, imageUrl }
router.post("/", authMiddleware, createPost);
router.get("/", authMiddleware, getAllPosts);
router.post("/:id/like", authMiddleware, likePost);
router.post("/:id/unlike", authMiddleware, unlikePost);
router.post("/:id/comment", authMiddleware, commentOnPost);
router.get("/feed", authMiddleware, getFeed);
router.get("/:id", authMiddleware, getPostById);
router.delete("/:id", authMiddleware, require('../controllers/postController').deletePost);

module.exports = router;
