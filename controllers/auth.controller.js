const jwt = require("jsonwebtoken");
const {
  JWT_ACCESS_TOKEN,
  JWT_REFRESH_TOKEN,
  ACCESS_TOKEN_EXPIRES_IN,
  REFRESH_TOKEN_EXPIRES_IN,
} = require("../config/jwt");

const bcrypt = require("bcrypt");
const User = require("../models/User.model");
const RefreshToken = require("../models/RefreshToken.model");

////////////////////
/// Register
////////////////////
const register = async (req, res) => {
  try {
    // Lấy thông tin từ req.body
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Vui lòng nhập đầy đủ thông tin" });
    }

    // Kiểm tra email đã tồn tại chưa
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email đã được sử dụng" });
    }

    // Hased mật khẩu
    const hashedPassword = await bcrypt.hash(password, 10);

    // Tạo user mới
    const newUser = await User.create({
      email,
      password: hashedPassword,
    });

    // Tạo access token
    // Access token lấy từ config/jwt.js
    const accessToken = jwt.sign({ userId: newUser._id }, JWT_ACCESS_TOKEN, {
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    });

    // Tạo refresh token
    const refreshToken = jwt.sign({ userId: newUser._id }, JWT_REFRESH_TOKEN, {
      expiresIn: REFRESH_TOKEN_EXPIRES_IN,
    });

    // Lưu refresh token vào database
    await RefreshToken.create({
      user: newUser._id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    }); // 7 days expiration

    // Thống báo đăng ký thành công
    res.status(201).json({
      success: true,
      user: { id: newUser._id, email: newUser.email },
      accessToken,
      refreshToken,
      message: "Đăng ký thành công",
    });
  } catch (error) {
    console.error("Lỗi đăng ký:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

////////////////////
/// Login
////////////////////
const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Không tìm thấy User" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Mật khẩu không đúng" });
  }

  const accessToken = jwt.sign({ userId: user._id }, JWT_ACCESS_TOKEN, {
    expiresIn: ACCESS_TOKEN_EXPIRES_IN,
  });

  const refreshToken = jwt.sign({ userId: user._id }, JWT_REFRESH_TOKEN, {
    expiresIn: REFRESH_TOKEN_EXPIRES_IN,
  });

  await RefreshToken.create({ user: user._id, token: refreshToken });

  res.json({ accessToken, refreshToken });
};

module.exports = {
  register,
  login,
};
