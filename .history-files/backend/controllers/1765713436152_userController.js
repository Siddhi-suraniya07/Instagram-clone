const User = require("../models/User");

const Post = require("../models/Post");

// FOLLOW USER
exports.followUser = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user.userId;

    
    if (targetUserId === currentUserId) {
      return res.status(400).json({ message: "You cannot follow yourself" });
    }

    const targetUser = await User.findById(targetUserId);
    const currentUser = await User.findById(currentUserId);

    if (!targetUser || !currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    
    // compare ids as strings to avoid ObjectId vs string mismatch
    if ((targetUser.followers || []).some(id => id.toString() === currentUserId)) {
      return res.status(400).json({ message: "Already following this user" });
    }

    targetUser.followers.push(currentUserId);
    currentUser.following.push(targetUserId);

    await targetUser.save();
    await currentUser.save();

    res.json({ message: "User followed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Follow failed" });
  }
};


// UNFOLLOW USER
exports.unfollowUser = async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user.userId;

    const targetUser = await User.findById(targetUserId);
    const currentUser = await User.findById(currentUserId);

    if (!targetUser || !currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // check if not following
      // check if not following (compare strings)
      if (!(targetUser.followers || []).some(id => id.toString() === currentUserId)) {
        return res.status(400).json({ message: "You are not following this user" });
      }

      targetUser.followers = targetUser.followers.filter(
        (id) => id.toString() !== currentUserId
      );

      currentUser.following = currentUser.following.filter(
        (id) => id.toString() !== targetUserId
      );

    await targetUser.save();
    await currentUser.save();

    res.json({ message: "User unfollowed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Unfollow failed" });
  }
};




/* GET LOGGED IN USER */
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to load profile" });
  }
};

/* GET ALL USERS */
exports.getAllUsers = async (req, res) => {
  try {
    // return newest users first so UI can show recent signups on top
    const users = await User.find()
      .select("username followers following profileImage createdAt")
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to load users" });
  }
};


// GET USER + POSTS
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    const posts = await Post.find({ author: user._id }).sort({ createdAt: -1 });

    res.json({ user, posts });
  } catch (err) {
    res.status(500).json({ message: "Failed to load user" });
  }
};
