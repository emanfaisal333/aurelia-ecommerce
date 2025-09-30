const express = require('express');
const router = express.Router();
const JewelryModel = require('../models/JewelryModel.js');
const OrderModel = require('../models/OrderModel.js');
const authenticateUser = require('../middleware/auth.js');

router.get('/getProducts/:category', async (req, res) => {

    try {
        const {category} = req.params;
        const products = await JewelryModel.find({category : category});

         const updatedProducts = products.map(item => ({
        ...item._doc,
        image: `${req.protocol}://${req.get("host")}/uploads/${item.image}`
      }));
  

        res.json(updatedProducts);
    } catch (error) {
        console.log("Error fetching products", error.message);
        res.status(500).json({error: 'Server Error while fetching products'});  
        // res.json([]);
    }
   
})

router.get('/getProduct/:id' ,async (req, res) => {

    try {
        const {id} = req.params;
        const product = await JewelryModel.findOne({_id: id});

         const updatedProduct = {
            ...product._doc,
            image: `${req.protocol}://${req.get("host")}/uploads/${product.image}`
        };

        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json({updatedProduct});
    } catch (error) {
        console.log("Error fetching product", error.message);
        res.status(500).json({error: 'Server Error while fetching product'});  
    }
   
})



module.exports = router;