// C:\Users\Lenovo\Desktop\LLM Resume project\Backend\controller\llm_controller.js

import { GoogleGenAI } from '@google/genai'; 
import Profile from '../models/Profile.js'; // Needed to fetch the user's data
import process from 'process'; 
import dotenv from 'dotenv'; // Ensure dotenv is loaded here if it's the main entry for this file

dotenv.config();

// Initialize AI client: Get API Key from environment
const apiKey = process.env.GEMINI_API_KEY; 

if (!apiKey) {
    console.error("FATAL ERROR in llm_controller: GEMINI_API_KEY is not set.");
    // Do not crash, but ensure no call is made.
}

// NOTE: Initializing a new AI client here for isolated testing.
// In index.js, the client is already initialized once, but for clean separation, we set it here.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null; 

console.log(`Gemini Client Status: ${ai ? 'Initialized' : 'Error - Key Missing'}`);

const modelName = "gemini-2.5-flash"; 

// --- Core Function to Generate Content ---
export const generateResumeContent = async (req, res) => {
  // We expect a single field called 'jobDescription' from the frontend (which is the full prompt string)
  const { jobDescription } = req.body; 

  if (!jobDescription) {
    return res.status(400).json({ success: false, error: 'Full prompt data (job description) is required.' });
  }

  // --- Start Generation Check ---
  if (!ai) {
     return res.status(503).json({ success: false, error: 'LLM Service Unavailable: GEMINI_API_KEY is missing from environment.' });
  }

  try {
    // We already passed all data via the fullPrompt from the frontend, so we skip DB lookup here.
    
    // 3. Call the Gemini API
    const result = await ai.models.generateContent({
        model: modelName,
        // The prompt comes directly from the FE (which merged the profile + job description)
        contents: jobDescription 
    });
    
    // Check if the response actually contains any text (Gemini API can return empty objects)
    const generatedText = result.text;
    if (!generatedText || generatedText.trim().length === 0) {
        throw new Error("Gemini returned an empty response (Quota limit reached or request was blocked).");
    }

    // 4. Return the LLM's raw text response
    res.json({ success: true, response: generatedText });

  } catch (error) {
    // Consolidated catch for API failure
    console.error(`Gemini API Failed in llm_controller:`, error.message);
    
    // Create a user-facing error message JSON structure for the frontend parser
    const errorMessageJson = JSON.stringify({
        optimizedSummary: `LLM Generation Failed. ${error.message}`,
        tailoredBulletPoints: [`Please check your GEMINI_API_KEY status and quota. Error: ${error.message.substring(0, 100)}...`],
        rawText: error.message
    });
    
    // Return a 200 OK so the frontend's JSON parsing is always hit, 
    // even for an error object, preventing frontend code from crashing.
    res.json({ success: false, response: errorMessageJson }); 
  }
};