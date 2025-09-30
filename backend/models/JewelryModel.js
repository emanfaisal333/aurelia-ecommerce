const mongoose = require("mongoose");

const JewelrySchema = new mongoose.Schema({
  productId: { type: String, required: true, unique: true },
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: [ "Necklace", "Bracelet", "Earrings"]  },
  material: { type: String, required: true },
  price: { type: Number, required: true, min: 0},
  description: { type: String, required: true, maxlength: 500 },
  quantity: { type: Number, required: true, min: 0 },
  image: { type: String,  required: true }
}, { timestamps: true });

module.exports = mongoose.model("Jewelry", JewelrySchema);
