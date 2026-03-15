// api/register.js
const jwt = require("jsonwebtoken");
const express = require("express");
const bcrypt = require("bcrypt");
const Users = require("../models/Users");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, mobileno, password, role = "user" } = req.body;

  if (!name || !email || !mobileno || !password) {
    return res.status(400).json({ message: "All fields are required." });
  }

  if (!["user", "staff", "admin"].includes(role)) {
    return res.status(400).json({ message: "Invalid role specified." });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const users = new Users({
      name,
      email,
      mobile: mobileno,
      password: hashedPassword,
      role,
      status: "active",
    });

    await users.save();

    res.status(200).json({ message: "Registration successful." });
  } catch (error) {
    console.error("Error during registration: ", error);
    res.status(500).json({
      message: "Registration failed. Email might already be in use.",
    });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    console.log("Login attempt for email:", email);

    const user = await Users.findOne({ email });

    if (!user) {
      return res.status(401).json({
        flag: "0",
        message: "Invalid email or password.",
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        flag: "0",
        message: "Invalid email or password.",
      });
    }

    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign(
      {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d",
      }
    );

    return res.status(200).json({
      flag: "1",
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error: ", error);
    return res.status(500).json({
      flag: "0",
      message: "Database error",
    });
  }
});

module.exports = router;