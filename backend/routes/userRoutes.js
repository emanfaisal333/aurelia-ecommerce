const express = require('express');
const router = express.Router();
const authenticateUser = require('../middleware/auth.js');
const bcrypt = require('bcryptjs');
const UserModel = require('../models/UserModel.js');

router.get('/profile', authenticateUser, async(req, res) => {

    try {
    const user = await UserModel.findById(req.userId).select("name email city address");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
  
})

module.exports = router;