const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: {  type: mongoose.Schema.Types.ObjectId,  ref: "Users", default: null,  },
  name: {  type: String,  required: true },
  email: { type: String, required: true, trim: true },
  phone: {  type: String,  required: true },
  address: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  postalCode: {
    type: String,
    required: true,
  },
   total: {
    type: Number,
    required: true,
  },
   totalItems: {
    type: Number,
    required: true,
  },
  cartItems: {
    type: [ ], 
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "completed", "shipped", "delivered"],
    default: "pending"
  },
  orderDate: {
    type: Date,
    default: Date.now, 
  },
}, {
    timestamps: true
});


const OrderModel = mongoose.model('Order', orderSchema);
module.exports = OrderModel;
