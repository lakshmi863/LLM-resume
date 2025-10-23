// src/api/auth.ts
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Define expected response type for login
interface LoginResponse {
    token: string;
}

// Function to handle user login
export const loginUser = async (email: string, password: string): Promise<LoginResponse> => {
    const response = await axios.post<LoginResponse>(`${API_BASE_URL}/users/login`, { email, password });
    return response.data;
};

// Function to handle user registration
export const registerUser = async (name: string, email: string, password: string): Promise<any> => {
    const response = await axios.post(`${API_BASE_URL}/users/register`, { name, email, password });
    return response.data;
};

// Note: No token header needed here, as it's not protected by middleware.