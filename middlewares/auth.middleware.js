const express = require("express");
const jwt = require("jsonwebtoken");
const { JWT_ACCESS_TOKEN } = require("../config/jwt");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "Không có bearer token" });

  const authToken = authHeader.split(" ")[1];
  if (!authToken)
    return res.status(401).json({ message: "Token không hợp lệ" });

  try {
    const decoded = jwt.verify(authToken, JWT_ACCESS_TOKEN);
    req.user = decoded;

    if (!req.user.userId) {
      return res.status(401).json({ message: "Payload Token không hợp lệ" });
    }

    next();
  } catch (error) {
    console.error("Lỗi xác thực token:", error);
    return res
      .status(401)
      .json({ message: "Token không hợp lệ hoặc đã hết hạn" });
  }
}

module.exports = authMiddleware;
