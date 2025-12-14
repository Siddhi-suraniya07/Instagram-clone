const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {
  followUser,
  unfollowUser,
  getAllUsers,
  getMe
} = require("../controllers/userController");

const { getUserById } = require("../controllers/userController");

router.get("/", authMiddleware, getAllUsers);
router.get("/me", authMiddleware, getMe);
router.post("/:id/follow", authMiddleware, followUser);
router.post("/:id/unfollow", authMiddleware, unfollowUser);
router.get('/:id', authMiddleware, getUserById);

module.exports = router;
