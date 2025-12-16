const Category = require("../models/Category.model");
const multer = require("multer");

////////////////////
// CREATE MULTI CATEGORY
//////////////////// af thee chi can get
const createMulti = async (req, res) => {
  try {
    const files = req.files;
    console.log("files", files);
    if (!files) return res.status(400).json({ message: "khong cos file" });

    const filePaths = files.map((file) => `/uploads/${file.filename}`);
    return res.status(200).json({ filePaths });
  } catch (error) {}
};

module.exports = {
  createMulti,
};
