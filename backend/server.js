require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require("path");
const UserModel = require('./models/UserModel.js');
const JewelryModel = require('./models/JewelryModel.js');
const jewelryRoutes = require('./routes/jewelryRoutes.js');
const orderRoutes = require('./routes/orderRoutes.js');
const userRoutes = require('./routes/userRoutes.js');

const app = express();
const port = 5000;

// ✅ Allow requests from ngrok frontend
app.use(cors({
  origin: '*', // your frontend ngrok URL
  credentials: true
}));

// app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose.connect("mongodb+srv://221400020:6VlLsB4AlmYF1tGS@cluster0.gsr81jt.mongodb.net/")
    .then(()=> console.log("DB connected"))
    .catch((err)=> console.log("DB NOT Connnected"));


app.post('/signUp', async(req, res) => {

    const {name, email, city, address, password} = req.body;

    try{

        const exists = await UserModel.findOne({email});
        if (exists) {
            return res.status(400).json({message: "User Already exists."});
        }

        const hash = await bcrypt.hash(password, 10);
        const newUser = await UserModel({
            name, 
            email,
            city,
            address,
            password: hash
        })

        await newUser.save();

        const token = jwt.sign({userId: newUser._id}, process.env.JWT_SECRET, {
            expiresIn: '6d',
        });

        return res.status(201).json({message: "User created.", token});

    }catch(err){
        console.log("User SignUp error", err);
        return res.status(500).json({message: "Server Error."});
    }
    
})

app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Sanitize input (basic)
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Invalid input types' });
    }

    const user = await UserModel.findOne({ email });

    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: '6d',
    });

    res.json({ token });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: 'Server error' });
  }
});


app.use('/user', userRoutes);
app.use('/jewelry', jewelryRoutes);
app.use('/order', orderRoutes);

// ✅ Serve React frontend (from Vite build)
app.use(express.static(path.join(__dirname, "../aurelia/dist")));

// ✅ Catch-all for React Router (fix for Express v5)
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "../aurelia/dist/index.html"));
})

app.listen(port, () => {
    console.log("Running on port: ", port);
})



