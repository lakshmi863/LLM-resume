// src/api/llm.ts
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Define the expected output from the LLM endpoint
interface LlmOutput {
    optimizedSummary?: string;
    tailoredBulletPoints?: string[];
    rawText?: string;
}

// Defines the data sent to the backend LLM route
interface GeneratePayload {
    jobDescription: string; // This is the combined prompt string
}

// Calls the backend to generate content
export const generateLlmContent = async (payload: GeneratePayload): Promise<LlmOutput> => {
    try {
        const response = await axios.post<{ success: boolean; response: string }>(
            `${API_BASE_URL}/llm/generate-content`, 
            payload
        );

        // The backend returns a string which should be JSON
        const rawResponse = response.data.response;
        
        try {
            // Attempt to parse the LLM's JSON output
            const parsed = JSON.parse(rawResponse);
            return parsed as LlmOutput;
        } catch (parseError) {
            // Return raw text as a fallback if JSON is invalid
            console.warn("LLM returned non-JSON text.", rawResponse);
            return { rawText: rawResponse };
        }

    } catch (error: any) {
        throw error.response?.data?.error || "LLM API failed unexpectedly.";
    }
};