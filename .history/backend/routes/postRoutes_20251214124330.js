const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createPost,
    likePost,
    <commentOnPost></commentOnPost>

 } = require("../controllers/postController");

router.post("/", authMiddleware, createPost);

module.exports = router;
