// server/routes/profile.js
import express from 'express';
const router = express.Router(); // express.Router() does not change for ES6
import auth from '../middleware/auth.js'; // Note the .js extension
import { getProfile, createOrUpdateProfile, deleteProfile } from '../controller/profileController.js'; // Import named exports

// @route    GET /api/profile
// @desc     Get current user's profile
// @access   Private
router.get('/', auth, getProfile); // Use the imported function directly

// @route    POST /api/profile
// @desc     Create or update user profile
// @access   Private
router.post('/', auth, createOrUpdateProfile); // Use the imported function directly

// @route    DELETE /api/profile
// @desc     Delete user profile
// @access   Private
router.delete('/', auth, deleteProfile); // Use the imported function directly

export default router; // Export the router as default