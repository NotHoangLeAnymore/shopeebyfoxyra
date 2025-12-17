const Product = require("../models/Products.model");
const slugify = require("slugify"); // chuyển chuỗi thành abc-xyz-123..

const createProduct = async (req, res) => {
  try {
    // quần áo phụ nữ: name
    // quan-ao-phu-nu: slug
    const {
      name,
      description,
      categoryId,
      price,
      originalPrice,
      variants,
      stock,
      isActive,
      tags,
      specifications,
    } = req.body;

    const userId = req.user.userId;

    if (!name || !description || !categoryId || !price || !stock) {
      return res.status(400).json({ message: "Vui lòng nhập đủ dữ liệu" });
    }

    //  Xử lý lưu hình ảnh sản phẩm
    const files = req.files;

    if (files.length == 0) {
      return res.status(400).json({ message: "Vui lòng gửi hình ảnh" });
    }

    const imageUrls = files.map((file) => `/uploads/${file.filename}`);

    //  Xử lý slug
    const slug = slugify(name, { lower: true, strict: true });

    const newProduct = new Product({
      name: name,
      slug: slug,
      description: description,
      category: categoryId,
      seller: userId,
      images: imageUrls,
      price: price,
      originalPrice: originalPrice,
      variants: JSON.parse(variants),
      stock: stock,
      isActive: isActive,
      tags: JSON.parse(tags),
      specifications: JSON.parse(specifications),
    });

    await newProduct.save();
    res.status(201).json({ message: "Tạo sản phẩm thành công", newProduct });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server", error: error.message });
  }
};

const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("category", "name");
    return res.status(200).json({
      message: "Lấy danh sách sản phẩm thành công",
      products: products,
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id).populate("category", "name");

    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }
    return res.status(200).json({ message: "Lấy sản phẩm thàn công", product });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    if (req.files.length > 0) {
      const files = req.files;
      const imageUrls = files.map((file) => `/uploads/${file.filename}`);
      product.images = imageUrls;
    }

    if (req.body.name) {
      product.name = req.body.name;
    }

    if (req.body.description) {
      product.description = req.body.description;
    }

    if (req.body.categoryId) {
      product.category = req.body.categoryId;
    }

    if (req.body.price) {
      product.price = req.body.price;
    }

    if (req.body.originalPrice) {
      product.originalPrice = req.body.originalPrice;
    }

    if (req.body.variants) {
      product.variants = JSON.parse(req.body.variants);
    }

    if (req.body.stock) {
      product.stock = req.body.stock;
    }

    if (req.body.isActive !== undefined) {
      product.isActive = req.body.isActive;
    }

    if (req.body.tags) {
      product.tags = JSON.parse(req.body.tags);
    }

    if (req.body.specifications) {
      product.specifications = JSON.parse(req.body.specifications);
    }

    await product.save();
    return res
      .status(200)
      .json({ message: "Cập nhật sản phẩm thàn công", product });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    await product.deleteOne();
    return res.status(200).json({ message: "Xóa sản phẩm thàn công" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
