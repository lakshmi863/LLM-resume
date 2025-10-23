import 'dotenv/config'; 
import { GoogleGenAI } from "@google/genai";
import process from 'process'; 

// ------------------------------------------
// Configuration
// ------------------------------------------
const apiKey = process.env.GEMINI_API_KEY; 
// Explicitly pass the key just to ensure authentication is reliable
const ai = new GoogleGenAI({ apiKey }); 

async function runChat() {
  if (!apiKey) {
    console.error("Error: GEMINI_API_KEY is not set in the environment.");
    return;
  }

  try {
    const model = "gemini-2.5-flash"; 

    // 1. Initialize a new chat session (creating a stateful context)
    // The history of this chat is stored within the 'chat' object
    const chat = ai.chats.create({ model });

    // --- First Message: Setting the context/state ---
    const response1 = await chat.sendMessage({
      message: "My name is lakshmi i build a Resume build project using llm."
    });
    
    console.log("--- Initial Context Response (from the AI) ---");
    console.log(response1.text.trim()); 
    // This response acknowledges the context you provided

    // --- Second Message: Asking a follow-up that relies on memory ---
    // The chat object uses the history of the conversation so far
    const response2 = await chat.sendMessage({
      message: "What is my profession and what is the key technology I focus on?"
    });

    console.log("\n--- Follow-up Response (uses context) ---");
    console.log(response2.text.trim());
    
    // Show the full exchange to prove the chat memory is working
    const history = await chat.getHistory();
    console.log("\n--- Full Conversation History ---");
    history.forEach(item => {
        // Correctly get content based on role (user uses 'message', model uses 'text')
        const content = item.role === 'user' ? item.message : item.text;
        console.log(`[${item.role.toUpperCase()}]: ${content.trim()}`);
    });

  } catch (error) {
    console.error("API Call Error:", error.message);
  }
}

// Ensure you call the correct function
runChat();

// NOTE: I am intentionally leaving the old run() function out to ensure 
// only the new chat code runs.