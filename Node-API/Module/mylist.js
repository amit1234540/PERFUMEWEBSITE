const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product"
    },
    name: String,
    price: Number,
    cartimage: String,
    quantity: {
      type: Number,
      default: 1
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  {
    timestamps: true // ✅ CORRECT POSITION
  }
);

const addcarts = mongoose.model("addcart", wishlistSchema);
module.exports = addcarts;


