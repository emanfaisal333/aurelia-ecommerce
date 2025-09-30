const express = require('express');
const router = express.Router();
const OrderModel = require('../models/OrderModel.js');
const authenticateUser = require('../middleware/auth.js');
const JewelryModel = require('../models/JewelryModel'); 
const orderEmailTemplate = require('../email/orderEmailTemplate.js');
const { emailSender } = require('../email/mailer.js');

router.post('/placeOrder', authenticateUser, async (req, res) => {
  console.log(req.userId);
  try {
    const { 
      name,
      email,
      phone,
      address,
      city,
      postalCode,
      total,
      totalItems,
      cartItems,
    } = req.body;

    if (!name || !email || !phone || !address || !city || !postalCode || !total || !totalItems) {
      return res.status(400).json({ error: 'Missing required fields.' });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty.' });
    }

    for (const item of cartItems) {
      const product = await JewelryModel.findById(item._id);

      if (!product) {
        return res.status(404).json({ error: `Product ${item.name} not found.` });
      }

      if (product.quantity < item.quantity) {
        return res.status(400).json({ error: `Only ${product.stock} of ${product.name} left in stock.` });
      }

      product.quantity -= item.quantity;
      await product.save();
    }

    const newOrder = new OrderModel({
      userId: req.userId || null,
      name,
      email,
      phone,
      address,
      city,
      postalCode,
      total,
      totalItems,
      cartItems,
      status: 'pending',
      orderDate: new Date()
    });

    const saved = await newOrder.save();
   

    try {
      await emailSender({
        // from: "221400020@gift.edu.pk",
        to: saved.email, 
        subject: `Order Confirmation - #${Date.now()}`,
        html: orderEmailTemplate(saved),
      });

      console.log("Order confirmation email sent to:", saved.email);
    } catch (emailErr) {
      console.error("Failed to send confirmation email:", emailErr.message);
    }

    res.status(200).json(saved);

  } catch (error) {
    console.log("Server Error while placing order", error.message);
    res.status(500).json({ error: 'Server Error while placing order' });  
  }
});


// router.post('/placeOrder' , authenticateUser, async (req, res) => {
// console.log(req.userId);
//     try {
//         const { 
//             name,
//             email,
//             phone,
//             address,
//             city,
//             postalCode,
//             total,
//             totalItems,
//             cartItems,
//         } = req.body;

         
//         if (!name || !email || !phone || !address || !city || !postalCode || !total || !totalItems) {
//             return res.status(400).json({ error: 'Missing required fields.' });
//         }

//         if (!cartItems || cartItems.length === 0) {
//             return res.status(400).json({ error: 'Cart is empty.' });
//         }

//         const newOrder = new OrderModel({
//             userId: req.userId || null,
//             name,
//             email,
//             phone,
//             address,
//             city,
//             postalCode,
//             total,
//             totalItems,
//             cartItems,
//             status: 'pending',
//             orderDate: new Date()
//         })

//         const saved = await newOrder.save();
//         res.status(200).json(saved);

//     } catch (error) {
//         console.log("Server Error while placing order", error.message);
//         res.status(500).json({error: 'Server Error while placing order'});  
//     }
   
// })

router.get('/getOrders', authenticateUser, async (req, res) => {

    try {
        const orders = await OrderModel.find({userId: req.userId});
        res.json(orders);
    } catch (error) {
        console.log("Error while fetching orders:", err);
        res.status(500).json({ error: "Error fetching orders" });
    }
 

})

module.exports = router;
