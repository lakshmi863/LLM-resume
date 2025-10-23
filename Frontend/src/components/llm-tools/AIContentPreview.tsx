// C:\Users\Lenovo\Desktop\LLM Resume project\Frontend\src\components\llm-tools\AIContentPreview.tsx
import React from 'react';

// --- Type Definitions (Needed for the userProfile prop) ---
// We keep the minimum imports needed. No imports from external modules/contexts/api.
interface ExperienceEntry { title: string; company: string; description: string[]; }
interface EducationEntry { degree: string; institution: string; location?: string; } 
// A minimal set of required profile fields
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
}
// --- End Type Definitions ---

// Define the expected structure of the LLM response
// This must match the JSON object we instructed the Gemini model to return 
interface LlmResponse {
    optimizedSummary?: string;
    tailoredBulletPoints?: string[];
    rawText?: string; // Fallback for when JSON parsing fails
}

interface AIContentPreviewProps {
    llmResponse: LlmResponse | null;
    userProfile: UserProfile | null;
}

const AIContentPreview: React.FC<AIContentPreviewProps> = ({ llmResponse, userProfile }) => {
    
    // 1. Initial State: No content yet
    if (!llmResponse) {
        return (
            <div style={{ padding: '15px', border: '1px dashed #ccc' }}>
                <p style={{ color: '#666', textAlign: 'center' }}>
                    Generated content will appear here after clicking "Generate Resume."
                </p>
                {!userProfile && (
                     <p style={{ color: '#e74c3c', textAlign: 'center', marginTop: '10px' }}>
                        Ensure your Profile is loaded/saved for generation.
                    </p>
                )}
            </div>
        );
    }

    // 2. Error/Fallback State: JSON parsing failed
    if (llmResponse.rawText) {
        return (
            <div style={{ padding: '15px', backgroundColor: '#fbeaea', border: '1px solid #e74c3c' }}>
                <h5>Generation Warning: Could not parse LLM output as structured JSON.</h5>
                <p>Please check the backend console for Gemini errors, or review the raw output formatting below:</p>
                <pre style={{ 
                    whiteSpace: 'pre-wrap', 
                    fontFamily: 'monospace', 
                    fontSize: '12px', 
                    backgroundColor: '#fff', 
                    padding: '10px' 
                }}>
                    {llmResponse.rawText}
                </pre>
            </div>
        );
    }

    // --- Helper Component: Top Contact Info ---
    const UserContactHeader = () => {
        if (!userProfile) return null; // Only show if profile data is available
        
        const { firstName, lastName, email, phone, linkedin, github } = userProfile;

        // A reusable link/info component
        const ContactLink: React.FC<{ value: string, label?: string, prefix?: string, style?: React.CSSProperties }> = ({ value, label, prefix = '', style = {} }) => {
            if (!value) return null;
            
            let text = value;
            let href = prefix + value;

            if (label && label.toLowerCase().includes('linked') || label?.toLowerCase().includes('github')) {
                 text = value.replace(/^(https?:\/\/)?(www\.)?/, '').replace(/\/$/, ''); // Clean URL for display
            }
            
            return (
                <span style={{ margin: '0 5px', display: 'inline-block', ...style }}>
                     {label}: <a href={href} target="_blank" rel="noopener noreferrer">{text}</a>
                </span>
            );
        }
        
        return (
            <div style={{ borderBottom: '2px solid #3498db', paddingBottom: '10px', marginBottom: '20px', textAlign: 'center' }}>
                <h2 style={{ margin: 0, color: '#2c3e50', fontSize: '1.8em' }}>{firstName} {lastName}</h2>
                <div style={{ fontSize: '12px', color: '#666', lineHeight: '1.2' }}>
                    <span style={{ margin: '0 10px', display: 'inline-block' }}>{phone}</span>
                    | <ContactLink value={email} prefix='mailto:' />
                    | <ContactLink value={linkedin} label='LinkedIn' prefix='https://' />
                    | <ContactLink value={github} label='GitHub' prefix='https://' />
                </div>
            </div>
        );
    }
    
    // --- Helper Component: Bottom Skills & Education ---
    const EducationAndSkillsFooter = () => {
        if (!userProfile) return null; // Only show if profile data is available

        return (
            <div style={{ marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
                {/* SKILLS SECTION */}
                <h4 style={{ color: '#2c3e50', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                    Skills
                </h4>
                {userProfile.skills.length > 0 ? (
                    <p style={{ lineHeight: '1.6' }}>
                       {userProfile.skills.join(' | ')} 
                    </p>
                ) : (
                    <p style={{ color: '#e67e22' }}>No skills saved in the user profile.</p>
                )}
                
                {/* EDUCATION SECTION */}
                <h4 style={{ marginTop: '20px', color: '#2c3e50', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                    Education
                </h4>
                {userProfile.education.length > 0 ? (
                    <ul style={{ paddingLeft: '0', listStyleType: 'none' }}>
                        {userProfile.education.map((edu, index) => (
                            <li key={index} style={{ marginBottom: '5px', lineHeight: '1.4' }}>
                                <strong>{edu.degree}</strong> from {edu.institution} {edu.location && `(${edu.location})`}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p style={{ color: '#e67e22' }}>No education saved in the user profile.</p>
                )}
            </div>
        )
    }

    // 3. Success State: Display the structured content
    const { optimizedSummary, tailoredBulletPoints } = llmResponse;

    return (
        <div style={{ fontFamily: 'Arial, sans-serif' }}>
            
            {/* NEW SECTION 1: USER CONTACT HEADER */}
            {userProfile && <UserContactHeader />} 
            
            {/* AI Optimized Summary Section */}
            <h4 style={{ marginTop: '10px', color: '#2c3e50', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                AI Optimized Summary
            </h4>
            <p style={{ 
                marginBottom: '20px', 
                borderLeft: '3px solid #3498db', 
                paddingLeft: '10px', 
                backgroundColor: '#ecf0f1',
                padding: '10px'
            }}>
                {optimizedSummary || "Summary generation failed or LLM returned an empty field."}
            </p>
            
            {/* Tailored Work Experience Section */}
            <h4 style={{ marginTop: '20px', color: '#2c3e50', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>
                Tailored Work Experience Bullet Points
            </h4>
            {tailoredBulletPoints && Array.isArray(tailoredBulletPoints) && tailoredBulletPoints.length > 0 ? (
                <ul style={{ paddingLeft: '20px', listStyleType: 'disc' }}>
                    {tailoredBulletPoints.map((point, index) => (
                        <li key={index} style={{ marginBottom: '8px', lineHeight: '1.4' }}>{point}</li>
                    ))}
                </ul>
            ) : (
                <p style={{ color: '#e67e22' }}>
                    No tailored bullet points were generated. Check your profile data and the job description.
                </p>
            )}

            {/* NEW SECTION 2: SKILLS AND EDUCATION FOOTER */}
            {userProfile && <EducationAndSkillsFooter />}

        </div>
    );
};

export default AIContentPreview;