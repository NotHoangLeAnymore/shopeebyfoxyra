const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = require("../utils/upload");
const { createMulti } = require("../controllers/products.controller");

router.post("/multifile", upload.array("files", 10), createMulti);

module.exports = router;

// cais nay viet ben kia roi ma nhi
