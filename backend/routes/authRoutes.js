const express = require("express");

const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { signup, login } = require("../controllers/authController");

router.post("/signup", signup);

router.post("/login", login);
router.get("/verify", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Token is valid",
    user: req.user,
  });
});
module.exports = router;