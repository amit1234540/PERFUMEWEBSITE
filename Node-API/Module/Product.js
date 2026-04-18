const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const productSchema = new Schema({
  name: String,
  price: String,
  category: String,
  img: String,
  hoverimg: String,
  isBestseller: { type: Boolean, default: false }
});

const Product = mongoose.model('product', productSchema);
module.exports = Product