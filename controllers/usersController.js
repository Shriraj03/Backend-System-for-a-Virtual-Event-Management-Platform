const usersModel = require("../models/usersModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
//const { db } = require("../models/usersmodel");
require("dotenv").config();
const salt= parseInt(process.env.SALT_ROUNDS) ;
const JWT_SECRET = process.env.JWT_SECRET;

const register = async (req, res) => {
  try {
    console.log(" Signup request body:", req.body );
    
    const { name, email, password,role } = req.body;
    console.log(" role:",role ,"name:", name, "email:", email );

    // Validation
    if (!name || !email || !password || !role) {
      console.log(" Missing required fields");
      
      return res.status(400).json({ message: "Name, email, role,and password are required" });
    }

    // Check if email exists
    const existingUser = await usersModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Create new user 
    const hashedPassword = await bcrypt.hash(password,salt );
    const dbUser = await usersModel.create({ name, email, password: hashedPassword, role });

    return res.status(200).json({
      message: "User created successfully",
      user: dbUser,
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};




const login = async (req, res) => {
    
    const { email, password } = req.body;

    const dbUser = await usersModel.findOne({email});

    if (!dbUser) {
        return res.status(401).json({ error: "Invalid email" });
    }
 
     const isSamePassword = await bcrypt.compare(password, dbUser.password);    
    if (!isSamePassword) {
        return res.status(401).json({ error: "Invalid password" });
    }
    const payload={ email: dbUser.email,role:dbUser.role};
    token= jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

     //return res.status(200).json(token);
     return res.status(200).json({ token });


}
module.exports = { register, login };