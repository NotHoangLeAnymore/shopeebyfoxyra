const express = require("express");
const cors = require("cors");
// const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const categoryRoutes = require("./routes/category.routes");
const productRoutes = require("./routes/products.routes");
const cartRoutes = require("./routes/cart.routes");

const app = express();

app.use(cors({ origin: true, credentials: true }));
// app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use("/uploads", express.static("uploads"));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

// simple health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

module.exports = app;
