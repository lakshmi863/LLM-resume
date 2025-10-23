// Frontend/src/pages/RegisterPage.tsx

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// Using the dedicated API function
import { registerUser } from '../api/auth'; 

// --- Helper for Handling Axios Errors in TypeScript ---
// A type guard/predicate to check if the unknown error is a recognized AxiosError
// We use the structural shape of a typical failed axios response: error.response.data
const isAxiosError = (error: unknown): error is { response?: { data?: { message?: string } } } => {
    return (
        typeof error === 'object' && 
        error !== null && 
        'response' in error
    );
};


const RegisterPage: React.FC = () => { // <--- Add Type
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    // Use React's form event type
    const handleSubmit = async (e: React.FormEvent) => { // <--- Add Type
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true); // <--- Add Loading State

        try {
            // Use the API helper function instead of raw axios
            await registerUser(name, email, password); 
            
            setSuccess('Registration successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);

        } catch (err: unknown) { // <--- The error is now 'unknown'
            let errorMessage = 'Registration failed. Check server status.';

            // Use the type guard to safely check the error object structure
            if (isAxiosError(err)) {
                errorMessage = err.response?.data?.message || errorMessage;
            }
            
            setError(errorMessage);

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px', border: '1px solid #ccc' }}>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} // <--- Fix 1: Input event uses (e)
                    required 
                    style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px' }}
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px' }}
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px' }}
                />
                <button 
                    type="submit" 
                    disabled={isLoading} // <--- Disable button when loading
                    style={{ padding: '10px 20px', width: '100%' }}
                >
                    {isLoading ? 'Registering...' : 'Register'}
                </button>
            </form>
            {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
            {success && <p style={{ color: 'green', marginTop: '10px' }}>{success}</p>}
            <p style={{ marginTop: '15px' }}>
                Already have an account? <Link to="/login">Login here</Link>
            </p>
        </div>
    );
};

export default RegisterPage;