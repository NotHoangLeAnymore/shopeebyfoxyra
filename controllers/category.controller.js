const Category = require("../models/Category.model");
const slugify = require("slugify"); // chuyển chuỗi thành abc-xyz-123..
const multer = require("multer");
const upload = multer({ dest: "uploads/" });


////////////////////
// CREATE CATEGORY
////////////////////
const createCategory = async (req, res) => {
  try {
    console.log("Request ", req);
    const { name, description, image, parent } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Yêu cầu điền tên category" });
    }

    const slug = slugify(name, { lower: true, strict: true });

    // Kiểm tra slug đã tồn tại chưa
    const existingCategory = await Category.findOne({ slug });
    if (existingCategory) {
      return res.status(400).json({ message: "Category này đã tồn tại" });
    }

    // Xác định level dựa trên parent
    let level = 0; // Mặc định level là 0 (category gốc)
    if (parent) {
      // Nếu có parent, tìm category cha để xác định level
      const parentCategory = await Category.findById(parent); // Tìm category cha
      if (!parentCategory) {
        return res
          .status(400)
          .json({ message: "Parent category không tồn tại" });
      }
      level = parentCategory.level + 1; // Level của category con là level của cha + 1
    }

    const category = await Category.create({
      name,
      slug,
      description,
      image: `/uploads/${req.file ? req.file.filename : ""}`,
      parent: parent || null,
      level,
    });

    return res
      .status(201)
      .json({ success: true, message: "Tạo category thành công", category });
  } catch (error) {
    console.error("Error creating category:", error);
    return res.status(500).json({ message: "Lỗi server ở createCategory" });
  }
};

////////////////////
// GET ALL CATEGORY
////////////////////
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .sort({ level: 1, createdAt: -1 }) // sắp xếp theo cha trước con sau, sau đó xếp category mới lên đầu
      .populate("parent", "name slug"); // populate để hiện object thật thay vì chỉ có ID

    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

////////////////////
// GET CATEGORY BY ID
////////////////////
const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id).populate(
      "parent",
      "name slug"
    );
    if (!category) {
      return res.status(404).json({ message: "Category không tồn tại" });
    }
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: "Lỗi server ở getCategoryById" });
  }
};

////////////////////
// UPDATE CATEGORY
////////////////////
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, image, parent, isActive } = req.body;

    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ message: "Category không tồn tại" });
    }

    if (name) {
      category.name = name;
      category.slug = slugify(name, { lower: true, strict: true });
    }

    if (description !== undefined) category.description = description;
    if (image !== undefined) category.image = image;
    if (isActive !== undefined) category.isActive = isActive;
    if (parent !== undefined) {
      if (parent) {
        const parentCategory = await Category.findById(parent);
        if (!parentCategory) {
          return res
            .status(400)
            .json({ message: "Parent category không tồn tại" });
        }
        category.parent = parent;
        category.level = parentCategory.level + 1;
      } else {
        category.parent = null;
        category.level = 0;
      }
    }

    await category.save();
    return res.json({
      success: true,
      message: "Cập nhật category thành công",
      category,
    });
  } catch (error) {
    console.error("Error updating category:", error);
    return res.status(500).json({ message: "Lỗi server ở updateCategory" });
  }
};

////////////////////
// DELETE CATEGORY
////////////////////
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ message: "Category không tồn tại" });
    }

    // Không cho phép xóa category nếu nó có category con
    const childCategory = await Category.findOne({ parent: id });
    if (childCategory) {
      return res
        .status(400)
        .json({ message: "Không thể xóa category có category con" });
    }

    await category.deleteOne();
    return res.json({ success: true, message: "Xóa category thành công" });
  } catch (error) {
    console.error("Error deleting category:", error);
    return res.status(500).json({ message: "Lỗi server ở deleteCategory" });
  }
};

module.exports = {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
