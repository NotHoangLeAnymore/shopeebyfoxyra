const express = require("express");
const router = express.Router();
const upload = require("../utils/upload");
const authMiddleware = require("../middlewares/auth.middleware");
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/products.controller");

router.post(
  "/",
  authMiddleware,
  upload.array("product_images", 10),
  createProduct
);
router.get("/", authMiddleware, getProducts);
router.get("/:id", authMiddleware, getProductById);
router.put("/:id", authMiddleware, updateProduct);
router.delete("/:id", authMiddleware, deleteProduct);

module.exports = router;
