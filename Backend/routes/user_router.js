import { registerUser, loginUser } from "../controller/user_controller.js";
import express from 'express';

const router = express.Router();

// User Registration Route
router.post('/register', registerUser);
// User Login Route
router.post('/login', loginUser);
export default router;