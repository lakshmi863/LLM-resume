import User from '../models/user_model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'mykey';

// User Registration (no changes needed here, looks good)
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10); // Changed to 10 rounds, 20 is very high and slow for typical web apps
    const newUser = new User({ name, email, password: hashedPassword });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });

  } catch (error) {
    console.error("🔥 Server Error:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// User Login - **CRITICAL FIX HERE**
export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email }); // Use findOne instead of find for a single user
        if (!user) { // Check if user exists
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        
        const isMatch = await bcrypt.compare(password, user.password); // Access user.password directly
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        
        const token = jwt.sign(
            { user: { id: user._id } }, // **FIXED**: Payload now has 'user: { id: ... }'
            JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.status(200).json({ token });
    } catch (error) {
        console.error("🔥 Server Error:", error); // Added logging for server errors
        res.status(500).json({ message: 'Server error', error: error.message }); // Send error message
    }
};