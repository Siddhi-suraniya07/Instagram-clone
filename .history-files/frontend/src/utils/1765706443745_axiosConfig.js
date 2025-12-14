const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createPost,
    likePost,
    commentOnPost,
    unlikePost,
    getFeed
 } = require("../controllers/postController");

router.post("/", authMiddleware, createPost);
router.post("/:id/like", authMiddleware, likePost);
router.post("/:id/unlike", authMiddleware, unlikePost);
router.post("/:id/comment", authMiddleware, commentOnPost);
router.get("/feed", authMiddleware, getFeed);

module.exports = router;
