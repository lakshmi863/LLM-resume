// src/context/AuthContext.tsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import type { ReactNode } from 'react'; // <--- FIX APPLIED
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// 1. Define Core Interfaces
interface User {
    email: string;
    name: string; 
}
// ... (rest of the interface definitions are correct) ...
interface AuthContextType {
    token: string | null;
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode; // ReactNode is now correctly imported
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    // ... (rest of the component logic is correct) ...
    // This is the complete, correct implementation after all the previous fixes.
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        // Axios interceptor to attach token to all outgoing requests
        const interceptor = axios.interceptors.request.use(
            config => {
                const currentToken = localStorage.getItem('token');
                if (currentToken) {
                    config.headers['x-auth-token'] = currentToken;
                }
                return config;
            },
            error => Promise.reject(error)
        );

        // Simple check to set initial user state on app load
        if (token) {
             const storedEmail = localStorage.getItem('userEmail');
             
             if (storedEmail) {
                setUser({ 
                    email: storedEmail,
                    name: storedEmail.split('@')[0] 
                });
             }
        }
        setIsLoading(false); 
        
        return () => axios.interceptors.request.eject(interceptor);
    }, [token]);


    const login = async (email: string, password: string): Promise<void> => {
        try {
            const res = await axios.post<{ token: string }>(`${API_BASE_URL}/users/login`, { email, password });
            const newToken = res.data.token;
            
            // Store necessary info
            localStorage.setItem('token', newToken);
            localStorage.setItem('userEmail', email); 
            
            setToken(newToken);
            
            setUser({ email, name: email.split('@')[0] }); 
        } catch (error: any) {
            console.error("Login failed:", error.response?.data);
            throw error.response?.data?.message || 'Login failed';
        }
    };

    const logout = (): void => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('userEmail');
    };

    const value: AuthContextType = {
        token,
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!token,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};