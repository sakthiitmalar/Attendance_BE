const db = require("../config/db");

const User = require("../models/User");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    await User.create({
      name,
      email,
      password
    });

    res.json({ message: "Registered ✅" });
  } catch (err) {
    res.json(err);
  }
};

// LOGIN (FIXED)
exports.login = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "Email/password missing"
      });
    }

    const user = await User.findOne({
      where: { email: email }
    });

    if (!user) {
      return res.json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.json({ message: "Wrong password" });
    }

    return res.json({
      success: true,
      user
    });

  } catch (err) {
    res.json(err);
  }
};