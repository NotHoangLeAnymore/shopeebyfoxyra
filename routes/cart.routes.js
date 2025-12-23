const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");
const { addToCart } = require("../controllers/cart.controller");

router.post("/", authMiddleware, addToCart);
// router.get("/:id", authMiddleware);
// router.put("/:id", authMiddleware);
// router.delete("/:id", authMiddleware);

module.exports = router;
