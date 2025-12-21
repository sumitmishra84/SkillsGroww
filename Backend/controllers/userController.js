const User = require('../models/User');

// Create a new user
exports.createUser = async (req, res) => {
  try {
    const { mobile_no, first_name, last_name, email, user_type } = req.body;

    // Check if the required fields are provided
    if (!first_name || !last_name || !mobile_no || !user_type) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newUser = await User.create({ mobile_no, first_name, last_name, email, user_type });
    res.status(201).json(newUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Generate OTP for a user
exports.generateOTP = async (req, res) => {
  const { mobile_no } = req.body;
  // Generate a random 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);
  await User.update({ otp: otp }, { where: { mobile_no } });
  res.status(200).json({ otp });
};
