const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

// Protected route
router.get("/check-token", authMiddleware, (req, res) => {
  res.json({
    message: "Token is valid",
    user: req.user,
  });
});

module.exports = router;
