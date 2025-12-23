const express = require("express");
const router = express.Router();
const upload = require("../utils/upload");
const authMiddleware = require("../middlewares/auth.middleware");
const {} = require("../controllers/order.controller");


router.get("/", authMiddleware, );
router.get("/:id", authMiddleware, );
router.put("/:id", authMiddleware, );
router.delete("/:id", authMiddleware, );

module.exports = router;
