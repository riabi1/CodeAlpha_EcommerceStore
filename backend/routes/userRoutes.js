const express = require("express");
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

// @route POST /api/users/register
// @desc Register a new user
// @access Public
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    //registration logic
    let user = await User.findOne({ email });

    if (user) return res.status(400).json({ msg: "User already exists" });

    user = new User({
      name,
      email,
      password,
    });
    await user.save();

    // create JWT Payload
    const payload = {
      user: {
        id: user.id,
        role: user.role,
      },
    };
    //sign and return the token along with user data
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "40h" },
      (err, token) => {
        if (err) throw err;
        //send the user and token in resonse
        res.status(200).json({
          user: {
            _id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          token,
        });
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

//@route POST /api/users/login
// @desc Login a user
// @access Public
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    //Find user by email
    let user = await User.findOne({ email });

    if (!user) return res.status(400).json({ msg: "Invalid Credentails" });
    const isMatch = await user.matchPassword(password);

    if (!isMatch) return res.status(400).json({ msg: "Invalid Credentails" });

    // create JWT Payload
    const payload = {
      user: {
        id: user.id,
        role: user.role,
      },
    };
    //sign and return the token along with user data
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "40h" },
      (err, token) => {
        if (err) throw err;
        //send the user and token in resonse
        res.json({
          user: {
            _id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          token,
        });
      }
    );
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

//@route GET /api/users/profile
// @desc Get logged-in user's profile
// @access Private
router.get("/profile", protect, async (req, res) => {
  res.json(req.user);
});

module.exports = router;
