const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./Model/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8000;
const URL = process.env.MONGODB_URL;

// CONNECT DB
const connectDB = async () => {
  try {
    await mongoose.connect(URL);
    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("❌ Database Error:", error.message);
  }
};

connectDB();

//AUTHENTIFICATION FOR REGISTER

app.post("/register", async (req, res) => {

  const { email, firstName, lastName, phoneNumber, password, location } = req.body;

  if(!email){
    return res.status(400).json({ message: "Please add email!"})
  }

  if(!password){
    return res.status(400).json({ message: "Please add password!"})
  }

    if(password.length < 6){
    return res.status(400).json({ message: "Password too short!"})
    
  }

  const existingUser = await User.findOne({ email })

  if(existingUser){
    return res.status(400).json ({ message: "User Account already existing"})
  }

  //HASH PASSWORD

  const hashedPassword = await bcrypt.hash(password, 12)

  const newUser = new User({ email, firstName, lastName, phoneNumber, password: hashedPassword, location})

  await newUser.save()

  res.status(201).json ({ 
    success: true,
     message: "User Account Created",
     newUser
     })

})

//AUTHENTICATION FOR LOGIN

app.post("/login", async (req, res)=>{

  const { email, password } = req.body

  if(!email || !password){
    return res.status(400).json({ message: "Please add all details!"})
  }

  const user = await User.findOne({ email })

  if(!user){
    return res.status(404).json({ message: "User account not found!"})

  }

  const isMatch = await bcrypt.compare(password, user.password)

  if(!isMatch){
    return res.status(400).json({ message: "Incorrect email or password!"})
  }

  //GENERATE TOKEN

  const accessToken = jwt.sign({id: user._id}, process.env.ACCESS_TOKEN, { expiresIn: "7d"})


   res.status(200).json({ 
    success: true,
    message: "Login Succesfull",
    accessToken,
    user: {
      id: user._id,
      email: user.email,
      fullName: `${user.firstName} ${user.lastName}`,
      phoneNumber: user.phoneNumber,
    }
   })

})