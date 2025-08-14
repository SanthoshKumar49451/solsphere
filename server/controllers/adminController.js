import Admin from '../models/adminModel.js';
import validator from 'validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv';

dotenv.config();

const createToken= (id)=>{
    const token= jwt.sign({id},process.env.JWT_SECRET)

 return token;

}

//Route for userLogin
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Admin.findOne({ email });

    if (!user) {
      return res.status(404).send({ success: false, msg: "User doesn't exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).send({ success: false, msg: "Invalid credentials" });
    }

    const token = createToken(user._id);
    return res.status(200).send({ success: true, msg: "Login successful", token });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).send({ success: false, msg: "Server error" });
  }
};

//route for userRegistration
const adminRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await Admin.findOne({ email });
    if (exists) {
      return res.status(400).send({ success: false, msg: "User already exists" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).send({ success: false, msg: "Invalid email" });
    }
    if (password.length < 8) {
      return res.status(400).send({ success: false, msg: "Password must be at least 8 characters" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await new Admin({ name, email, password: hashedPassword }).save();

    return res.status(201).send({ success: true, msg: "Registered successfully" });
  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(500).send({ success: false, msg: "Server error" });
  }
};




export {adminLogin,adminRegister}