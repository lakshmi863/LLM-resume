// src/components/profile/ProfileForm.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../shared/LoadingSpinner';
import ExperienceEditor from './ExperienceEditor'; 
import EducationEditor from './EducationEditor'; 

const API_BASE_URL = 'http://localhost:5000/api';

// --- Type Definitions (Must match Backend/models/Profile.js) ---
interface ExperienceEntry { 
    title: string; 
    company: string; 
    location?: string;
    startDate: string; // Using string for date input fields
    endDate?: string;
    description: string[]; 
}

interface EducationEntry { 
    degree: string; 
    institution: string; 
    location?: string;
    startDate?: string;
    endDate?: string;
}

interface ProfileData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    professionalSummary: string;
    skills: string[]; // Stored as array
    experience: ExperienceEntry[];
    education: EducationEntry[];
}

const ProfileForm: React.FC = () => {
    const { token, user } = useAuth();
    const [profileData, setProfileData] = useState<ProfileData>({
        firstName: '', lastName: '', email: user?.email || '', phone: '', linkedin: '', github: '',
        professionalSummary: '', skills: [], experience: [], education: []
    });
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Fetch Profile on Mount
    useEffect(() => {
        if (!token) return;
        const fetchProfile = async () => {
            try {
                const res = await axios.get<ProfileData>(`${API_BASE_URL}/profile`);
                // Use existing data, ensuring nested arrays are initialized
                setProfileData(prev => ({ 
                    ...prev, 
                    ...res.data,
                    skills: res.data.skills || [],
                    experience: res.data.experience || [],
                    education: res.data.education || [],
                })); 
            } catch (err: any) {
                // 404 is acceptable (profile does not exist yet)
                if (err.response?.status !== 404) {
                    setError('Failed to load profile.');
                }
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfile();
    }, [token]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProfileData(prev => ({ ...prev, [name]: value }));
    };

    // Handler for the skills field (string <-> array conversion)
    const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const skillsString = e.target.value;
        // Convert comma-separated string into an array
        const skillsArray = skillsString.split(',').map(s => s.trim()).filter(s => s);
        setProfileData(prev => ({ ...prev, skills: skillsArray }));
    };
    
    // Generic handler for updating the state of array-type fields (Experience/Education)
    const handleArrayFieldChange = <T,>(field: keyof ProfileData, newArray: T[]) => {
        setProfileData(prev => ({ ...prev, [field]: newArray } as ProfileData));
    };
    
    // --- Experience Array Handlers ---
    const handleAddExperience = () => {
        const newExp: ExperienceEntry = { 
            title: '', company: '', startDate: '', description: [''] 
        };
        handleArrayFieldChange<ExperienceEntry>('experience', [...profileData.experience, newExp]);
    };
    const handleDeleteExperience = (index: number) => {
        handleArrayFieldChange<ExperienceEntry>('experience', profileData.experience.filter((_, i) => i !== index));
    };

    // --- Education Array Handlers ---
    const handleAddEducation = () => {
        const newEdu: EducationEntry = { degree: '', institution: '' };
        handleArrayFieldChange<EducationEntry>('education', [...profileData.education, newEdu]);
    };
    const handleDeleteEducation = (index: number) => {
        handleArrayFieldChange<EducationEntry>('education', profileData.education.filter((_, i) => i !== index));
    };


      const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setError('');
        setMessage('');

        try {
            // Check your backend model and what is sent back. 
            // We use 'ProfileData' but include the MongoDB internal fields
             const res = await axios.post<any>(`${API_BASE_URL}/profile`, profileData); 
            
            const updatedData: ProfileData = { // FIX 2: Manually map fields to be sure
                 firstName: res.data.firstName || '',
                 lastName: res.data.lastName || '',
                 email: res.data.email || user?.email || '', // Fallback to user email if missing
                 phone: res.data.phone || '',
                 linkedin: res.data.linkedin || '',
                 github: res.data.github || '',
                 professionalSummary: res.data.professionalSummary || '',
                 skills: res.data.skills || [], // Essential to fall back to an empty array, not undefined
                 experience: res.data.experience || [],
                 education: res.data.education || [],
            };

            setProfileData(updatedData); // Use the guaranteed clean object

            setMessage('Profile saved successfully!');
        } catch (err: any) {
            setError(err.response?.data?.msg || 'Failed to save profile.');
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <LoadingSpinner message="Loading Profile Data..." />;

    return (
        <form onSubmit={handleSubmit} style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', border: '1px solid #ddd' }}>
            <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Personal Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
                <input name="firstName" value={profileData.firstName} onChange={handleChange} placeholder="First Name" required />
                <input name="lastName" value={profileData.lastName} onChange={handleChange} placeholder="Last Name" required />
                <input type="email" name="email" value={profileData.email} onChange={handleChange} placeholder="Email" required />
                <input name="phone" value={profileData.phone} onChange={handleChange} placeholder="Phone" />
                <input name="linkedin" value={profileData.linkedin} onChange={handleChange} placeholder="LinkedIn URL" />
                <input name="github" value={profileData.github} onChange={handleChange} placeholder="GitHub URL" />
            </div>

            <h3 style={{ marginTop: '30px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Professional Summary</h3>
            <textarea 
                name="professionalSummary" 
                value={profileData.professionalSummary} 
                onChange={handleChange} 
                rows={5} 
                placeholder="Write a brief professional summary (The LLM will optimize this later)" 
                style={{ width: '100%', padding: '10px' }}
            />

            <h3 style={{ marginTop: '30px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Skills</h3>
            <input 
                name="skills"
                value={profileData.skills.join(', ')}
                onChange={handleSkillsChange}
                placeholder="Skills (comma separated: JavaScript, React, Node.js, MongoDB)"
                style={{ width: '100%', padding: '10px' }}
            />

            {/* Nested Array Components */}
            <h3 style={{ marginTop: '30px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Experience</h3>
            <ExperienceEditor 
                experience={profileData.experience} 
                onUpdate={(arr) => handleArrayFieldChange('experience', arr)}
                onAdd={handleAddExperience}
                onDelete={handleDeleteExperience}
            />

            <h3 style={{ marginTop: '30px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>Education</h3>
            <EducationEditor 
                education={profileData.education} 
                onUpdate={(arr) => handleArrayFieldChange('education', arr)}
                onAdd={handleAddEducation}
                onDelete={handleDeleteEducation}
            />


            <button type="submit" disabled={isSaving} style={{ marginTop: '30px', padding: '10px 30px', backgroundColor: '#2ecc71', color: 'white', border: 'none', cursor: 'pointer' }}>
                {isSaving ? 'Saving...' : 'Save Full Profile'}
            </button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {message && <p style={{ color: 'green' }}>{message}</p>}
        </form>
    );
};

export default ProfileForm; 