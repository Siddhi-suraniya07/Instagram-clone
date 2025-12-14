const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createPost,
    likePost,
    commentOnPost,
    unlikePost,
    g
 } = require("../controllers/postController");

router.post("/", authMiddleware, createPost);
router.post("/:id/like", authMiddleware, likePost);
router.post("/:id/unlike", authMiddleware, unlikePost);
router.post("/:id/comment", authMiddleware, commentOnPost);

module.exports = router;
