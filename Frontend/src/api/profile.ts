// src/api/profile.ts
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Define the core types used in ProfileForm.tsx
interface ExperienceEntry { title: string; company: string; description: string[]; }
interface EducationEntry { degree: string; institution: string; }
interface ProfileData {
    firstName: string; lastName: string; email: string; phone: string; linkedin: string; github: string;
    professionalSummary: string; skills: string[]; experience: ExperienceEntry[]; education: EducationEntry[];
}

// Fetches the profile for the currently authenticated user
export const fetchProfile = async (): Promise<ProfileData> => {
    // Axios uses the x-auth-token interceptor setup in AuthContext.tsx
    const response = await axios.get<ProfileData>(`${API_BASE_URL}/profile`);
    return response.data;
};

// Creates or updates the user profile
export const saveProfile = async (data: ProfileData): Promise<ProfileData> => {
    const response = await axios.post<ProfileData>(`${API_BASE_URL}/profile`, data);
    return response.data;
};