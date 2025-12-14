const Post = require("../models/Post");
const User = require("../models/User");   

// CREATE POST
exports.createPost = async (req, res) => {
  try {
    console.log("req.file:", req.file);   // check if file is received
    console.log("req.body:", req.body);   // check caption

    const { caption } = req.body;

    // Accept either an uploaded file (old behavior) or an imageUrl in the request body.
    const imageUrl = req.body.imageUrl || (req.file ? `/uploads/${req.file.filename}` : null);

    if (!imageUrl || !caption) {
      return res.status(400).json({ message: "Image URL and caption are required" });
    }

    let post = await Post.create({
      imageUrl,
      caption,
      author: req.user.userId,
    });

    post = await Post.findById(post._id).populate("author", "username");

    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    console.error("Create Post Error:", error);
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

    // include user's own posts as well
    const ids = [...followingIds, userId];
    const posts = await Post.find({ author: { $in: ids } })
      .sort({ createdAt: -1 })
      .populate("author", "username");

    console.log("posts fetched:", posts.length);
    res.json(posts);
  } catch (error) {
    console.error("Feed error:", error); // check console for real error
    res.status(500).json({ message: "Failed to load feed" });
  }
};


// GET ALL POSTS (for explore sidebar)
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("author", "username profileImage");

    res.json(posts);
  } catch (error) {
    console.error("Get all posts error:", error);
    res.status(500).json({ message: "Failed to load posts" });
  }
};


// GET SINGLE POST
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "username")
      .populate("comments.user", "username");

    if (!post) return res.status(404).json({ message: "Post not found" });

    // prefix imageUrl if needed
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: "Failed to load post" });
  }
};


// DELETE POST (author only)
exports.deletePost = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.author.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await Post.findByIdAndDelete(postId);

    res.json({ message: 'Post deleted' });
  } catch (err) {
    console.error('Delete post error:', err);
    res.status(500).json({ message: 'Failed to delete post' });
  }
};

