const asyncHandler = require("../utils/asyncHandler");
const authService = require("../services/authService");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const newUser = await authService.registerUser(name, email, password);

  res.json({
    message: "User registered",
    user: newUser,
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const data = await authService.loginUser(email, password);

  res.json({
    message: "Login success",
    user: data.user,
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  });
});

const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new Error("Refresh token required");
  }

  const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);

  const foundUser = await User.findById(decoded.id);
  if (!foundUser) {
    throw new Error("User not found");
  }

  const newAccessToken = jwt.sign(
    { id: foundUser._id },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  res.json({
    accessToken: newAccessToken,
  });
});

module.exports = { register, login, refresh };