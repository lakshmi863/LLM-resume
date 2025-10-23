// src/pages/TailorDocumentPage.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/shared/LoadingSpinner'; 
import AIContentPreview from '../components/llm-tools/AIContentPreview'; 
import JobDescriptionInput from '../components/llm-tools/JobDescriptionInput'; 

const API_BASE_URL = 'http://localhost:5000/api';

// --- Re-define Types from Profile.js Mongoose Model (must match backend) ---
// Note: These must exactly match the interfaces you use in AIContentPreview.tsx
interface ExperienceEntry { title: string; company: string; description: string[]; }
interface EducationEntry { degree: string; institution: string; location?: string; } // Added location here for consistency

interface UserProfile {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    professionalSummary: string;
    skills: string[];
    experience: ExperienceEntry[];
    education: EducationEntry[];
    user: string; 
    // Other fields (like _id) exist, but the required ones are here
}

interface LlmResponse {
    optimizedSummary?: string;
    tailoredBulletPoints?: string[];
    rawText?: string; 
}

// Helper function to create the detailed prompt
const createLLMPrompt = (profile: UserProfile, jobDesc: string, type: string): string => {
    
    const prompt = `You are an expert ${type} writer. Based on the following USER PROFILE DATA and TARGET JOB DESCRIPTION, generate optimized content. 
    Format your entire output as a single JSON object with two keys: "optimizedSummary" (string) and "tailoredBulletPoints" (array of strings). 
    
    --- USER PROFILE DATA (JSON Stringified) ---
    ${JSON.stringify(profile, null, 2)}
    
    --- TARGET JOB DESCRIPTION ---
    ${jobDesc}
    
    --- INSTRUCTIONS ---
    Generate content tailored for the job description.`;

    // DEBUG LOG (Optional but recommended for testing)
    // console.log("--- FINAL LLM PROMPT SENT TO BACKEND ---", prompt);

    return prompt;
};


const TailorDocumentPage: React.FC = () => {
    const { token } = useAuth();
    const [jobDescription, setJobDescription] = useState<string>('');
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [llmResponse, setLlmResponse] = useState<LlmResponse | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [profileLoading, setProfileLoading] = useState<boolean>(true);

    // 1. Fetch User Profile Data
    useEffect(() => {
        if (!token) return;
        const fetchProfile = async () => {
            setProfileLoading(true);
            try {
                // Must explicitly specify the response type (UserProfile)
                const res = await axios.get<UserProfile>(`${API_BASE_URL}/profile`); 
                 // Ensure nested fields are never null/undefined before passing to LLM
                const fetchedProfile: UserProfile = { 
                     ...res.data,
                     skills: res.data.skills || [],
                     experience: res.data.experience || [],
                     education: res.data.education || [],
                }
                setUserProfile(fetchedProfile);
            } catch (err: any) {
                // 404 means profile is new/empty, which is fine
                if (err.response?.status !== 404) { 
                    setError("Failed to load profile data. Please ensure your profile is complete.");
                }
            } finally {
                setProfileLoading(false);
            }
        };
        fetchProfile();
    }, [token]);


    // 2. Logic to Generate LLM Content
    const generateContent = async (documentType: 'resume' | 'cover-letter') => {
        if (!jobDescription || !userProfile) {
            setError("Please paste a job description and ensure your profile is loaded.");
            return;
        }

        setIsLoading(true);
        setError('');
        setLlmResponse(null);

        try {
            const fullPrompt = createLLMPrompt(userProfile, jobDescription, documentType);
            
            // NOTE: The backend API (llm_controller.js) returns a JSON *string* 
            // inside the 'response' field of a success object.
            const res = await axios.post<{ success: boolean; response: string }>(`${API_BASE_URL}/llm/generate-content`, { 
                jobDescription: fullPrompt 
            });

            const rawResponse = res.data.response || ""; // Fallback for null
            let cleanedResponse = rawResponse.trim();
            
            // --- FINAL ROBUST JSON PARSING FIX ---
            // Extracts content between the first { and the last }
            const start = cleanedResponse.indexOf('{');
            const end = cleanedResponse.lastIndexOf('}');

            if (start !== -1 && end !== -1 && end > start) {
                cleanedResponse = cleanedResponse.substring(start, end + 1).trim();
            }
            
            try {
                // Attempt to parse the now-cleaned response
                const parsedResponse = JSON.parse(cleanedResponse);
                setLlmResponse(parsedResponse);
            } catch (parseError) {
                // Fallback for ultimate parsing failure
                console.warn("LLM response was not valid JSON after cleanup. Showing raw text.", rawResponse);
                setLlmResponse({ rawText: rawResponse });
            }

        } catch (err: any) {
            console.error("LLM Generation Error:", err);
            // This pulls the error message from the backend's catch block (llm_controller.js)
            const userFriendlyError = err.response?.data?.error || "An error occurred during content generation (Server or Network Error).";
            setError(userFriendlyError);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h3>Tailor Your Documents with LLM</h3>
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <div style={{ display: 'flex', gap: '40px', marginTop: '20px' }}>
                {/* Left Panel: Input & Controls */}
                <div style={{ flex: 1, padding: '20px', border: '1px solid #ddd', borderRadius: '5px' }}>
                    <JobDescriptionInput 
                        value={jobDescription} 
                        onChange={(e) => setJobDescription(e.target.value)} 
                        disabled={isLoading}
                    />
                    <button 
                        onClick={() => generateContent('resume')} 
                        disabled={isLoading || profileLoading || !userProfile || !jobDescription}
                        style={{ padding: '10px 20px', marginRight: '10px' }}
                    >
                        {isLoading ? "Generating..." : "Generate Resume"}
                    </button>
                    <button 
                        onClick={() => generateContent('cover-letter')} 
                        disabled={isLoading || profileLoading || !userProfile || !jobDescription}
                        style={{ padding: '10px 20px' }}
                    >
                        Generate Cover Letter
                    </button>
                    <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
                        Status: {profileLoading ? "Loading Profile..." : (userProfile ? "Profile Loaded." : "Profile Missing!")}
                    </p>
                </div>

                {/* Right Panel: AI-Generated Content Preview */}
                <div style={{ flex: 1, padding: '20px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
                    <h4>AI-Generated Content Preview</h4>
                    {isLoading && <LoadingSpinner message="Waiting for LLM Response..." />}
                    {!isLoading && (
                        <AIContentPreview 
                            llmResponse={llmResponse} 
                            userProfile={userProfile} 
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default TailorDocumentPage;