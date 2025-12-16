const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Kết nối thành công với MongoDB");
  } catch (error) {
    console.error("Lỗi kết nối với MongoDB: ", error.message);
    process.exit(1); // Kết thúc tiến trình node ngay lập tức
  }
}

module.exports = connectDB;
