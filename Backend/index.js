import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors'; 
// Assuming you still need these for your other routes
import connectDB from './db/db.js';
import userRouter from './routes/user_router.js';
import profileRoutes from './routes/profile.js';
import llmRouter from './routes/llm_router.js'; 


import { GoogleGenAI } from '@google/genai'; 


dotenv.config(); // Load environment variables from .env
const app = express();
const PORT = process.env.PORT || 5000;

const corsOptions = {
    origin: '*', // <-- Allow requests ONLY from your frontend port
    credentials: true, // Allow cookies, authorization headers, etc.
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allow all common methods
    allowedHeaders: 'Content-Type,x-auth-token', // Essential for the JWT header
};


app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB(); 

app.use('/api/llm', llmRouter);
// --- END LLM TEST ROUTE ---
app.use('/api/users', userRouter);
app.use('/api/profile', profileRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('User Authentication API is running');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
  console.log('Testing the new Gemini SDK setup...');
});