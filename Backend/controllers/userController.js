const User = require('../models/User'); // Import the User model

// Create a new user
exports.createUser = async (req, res) => {
  try {
    const { mobile_no, first_name, last_name, email, user_type } = req.body;

    // Check if the required fields are provided
    if (!first_name || !last_name || !mobile_no || !user_type) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Create a new user in the database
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
    const users = await User.findAll(); // Fetch all users
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Generate OTP for a user
exports.generateOTP = async (req, res) => {
  const { mobile_no } = req.body;  // Extract the mobile number from the request body

  try {
    // Check if the user exists in the database
    const user = await User.findOne({ where: { mobile_no } });

    if (!user) {
      return res.status(403).json({ message: 'Mobile number not found' }); // Return 403 if not found
    }

    // Generate a random 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Update OTP in the database
    await User.update({ otp: otp }, { where: { mobile_no } });

    // Return OTP to the client (In real-world applications, you would send this OTP via SMS or email)
    res.status(200).json({ otp }); // Sending OTP in the response (not recommended for production, use SMS instead)
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message }); // Handle unexpected errors
  }
};
