const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createPost,
    like

 } = require("../controllers/postController");

router.post("/", authMiddleware, createPost);

module.exports = router;
