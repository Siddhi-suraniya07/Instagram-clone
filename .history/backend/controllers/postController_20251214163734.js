const Post = require("../models/Post");
const User = require("../models/User");   

const Post = require("../models/Post");

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    const { caption } = req.body;

    // Multer adds file info in req.file
    if (!req.file || !caption) {
      return res.status(400).json({ message: "Image and caption are required" });
    }

    // Store the image URL as the filename (or you can use a folder path)
    const imageUrl = `/uploads/${req.file.filename}`;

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
    console.error(error);
    res.status(500).json({ message: "Failed to create post" });
  }
};




// LIKE POST
exports.likePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.likes.includes(userId)) {
      return res.status(400).json({ message: "Post already liked" });
    }

    post.likes.push(userId);
    await post.save();

    res.json({ message: "Post liked" });
  } catch (error) {
    res.status(500).json({ message: "Like failed" });
  }
};


// UNLIKE POST
exports.unlikePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (!post.likes.includes(userId)) {
      return res.status(400).json({ message: "Post not liked yet" });
    }

    post.likes = post.likes.filter(
      (id) => id.toString() !== userId
    );

    await post.save();

    res.json({ message: "Post unliked" });
  } catch (error) {
    res.status(500).json({ message: "Unlike failed" });
  }
};



// COMMENT ON POST
exports.commentOnPost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.comments.push({
      user: userId,
      text,
    });

    await post.save();

    res.json({ message: "Comment added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Comment failed" });
  }
};


// GET FEED
exports.getFeed = async (req, res) => {
  try {
    console.log("req.user:", req.user); // should show userId

    const userId = req.user.userId;

    const user = await User.findById(userId).select("following");
    console.log("user:", user);

    if (!user) return res.status(404).json({ message: "User not found" });

    const followingIds = user.following || [];
    console.log("followingIds:", followingIds);

    const posts = await Post.find({ author: { $in: followingIds } })
      .sort({ createdAt: -1 })
      .populate("author", "username");

    console.log("posts fetched:", posts.length);
    res.json(posts);
  } catch (error) {
    console.error("Feed error:", error); // check console for real error
    res.status(500).json({ message: "Failed to load feed" });
  }
};

