const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createPost,
    likePost,
    commentOnPost,
    unlikePost
 } = require("../controllers/postController");

router.post("/", authMiddleware, createPost);
router.post("/:id/like", authMiddleware, likePost);

module.exports = router;
