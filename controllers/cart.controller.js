const Cart = require("../models/Cart.model");
const Product = require("../models/Products.model");

// Thêm vào giỏ hàng
const addToCart = async (req, res) => {
  try {
    const { productId, quantity, variant } = req.body;
    const userId = req.user.userId;

    if (!productId || !quantity || !variant || quantity < 0) {
      return res
        .status(400)
        .json({ success: false, message: "Không thể thêm vào giỏ hàng" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Sản phẩm không tồn tại" });
    }

    const variantItem = product.variants.find((item) => item.name === variant);
    if (!variantItem) {
      return res
        .status(400)
        .json({ success: false, message: "Biến thể sản phẩm không tồn tại" });
    }

    const variantPrice = variantItem.price;

    const totalAmount = variantPrice * quantity;

    const newCart = new Cart({
      user: userId,
      items: [
        {
          product: productId,
          variant: variant,
          quantity: quantity,
          price: variantPrice,
        },
      ],
      totalAmount: totalAmount,
    });

    await newCart.save();

    return res.status(200).json({
      success: true,
      message: "Thêm vào giỏ hàng thành công",
      cart: newCart,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Sản phẩm chưa được thêm vào giỏ hàng",
      error: error.message,
    });
  }
};

exports.addToCart = addToCart;
