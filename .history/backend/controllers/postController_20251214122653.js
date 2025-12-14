const Post = require("../models/Post");

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    const { imageUrl, caption } = req.body;

    if (!imageUrl || !caption) {
      return res.status(400).json({ message: "Image URL and caption are required" });
    }

    const post = await Post.create({
      imageUrl,
      caption,
      author: req.user.userId,
    });

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create post" });
  }
};
