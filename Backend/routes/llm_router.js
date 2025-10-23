// Backend/routes/llm_router.js
import express from 'express';
import auth from '../middleware/auth.js'; // Protect routes
import { generateResumeContent } from '../controller/llm_controller.js'; // New controller

const router = express.Router();

// @route    POST /api/llm/generate-content
// @desc     Generates tailored resume/summary content using LLM
// @access   Private (Requires JWT)
router.post('/generate-content', auth, generateResumeContent); 

// Optionally, keep a basic test route
// router.get('/models', auth, listModels); 

export default router;