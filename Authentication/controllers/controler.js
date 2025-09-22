const {User} = require('../models/user');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const validate = require('validator');
const SECRET_KEY = "mysecretkey";

async function signUp(req, res){
 const { firstName,email, password } = req.body;

  // validate inputs
  // const { isValid, errors } = validate(email, password);
  // if (!isValid) {
  //   return res.status(400).json({ errors });
  // }

  try {
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ email, password: hashedPassword });
    await newUser.save();

    res.json({ message: "Signup successful!", data: newUser});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function login(req, res){
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, email: user.email }, SECRET_KEY, { expiresIn: "1h" });

    res.cookie("token", token, { httpOnly: true }).json({ message: "Login successful!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function profile(req, res) {
  try {
    console.log("Req.user:", req.user); // 👈 Debugging
    const user = await User.findById(req.user.id).select("-password");
    
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


module.exports = {
  signUp,
  login,
  profile
}
