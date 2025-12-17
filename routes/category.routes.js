const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = require("../utils/upload");
const authMiddleware  = require("../middlewares/auth.middleware");

const {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

router.post("/", authMiddleware, upload.single("avatar"), createCategory);
router.post("/", authMiddleware, createCategory);
router.get("/", authMiddleware, getCategories);
router.get("/:id", authMiddleware, getCategoryById);
router.put("/:id", authMiddleware, updateCategory);
router.delete("/:id", authMiddleware, deleteCategory);

module.exports = router;
