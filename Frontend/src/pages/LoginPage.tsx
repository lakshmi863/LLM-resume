// Frontend/src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Removed .tsx extension

// --- Reusable Type Guard for Login Error ---
// The AuthContext's login function throws a string error if caught cleanly.
// If an unhandled network error occurs, it is an unknown type.
const isErrorString = (err: unknown): err is string => {
    return typeof err === 'string';
};

const LoginPage: React.FC = () => { // <--- Add Component Type
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false); // <--- Add Loading State
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // Redirect if already logged in
    if (isAuthenticated) {
        navigate('/tailor', { replace: true });
        return null;
    }

    // Use React's form event type
    const handleSubmit = async (e: React.FormEvent) => { // <--- Add Type
        e.preventDefault();
        setError('');
        setIsLoading(true); // <--- Set Loading State

        try {
            // The useAuth().login handles the API call and sets the JWT
            await login(email, password); 
            navigate('/tailor', { replace: true });
            
        } catch (err: unknown) { // <--- The error is now 'unknown'
            let errorMessage = 'Login failed: Invalid credentials or server error.';

            // Check if the error is the expected string thrown by the AuthProvider
            if (isErrorString(err)) {
                errorMessage = err;
            }
            
            setError(errorMessage);

        } finally {
            setIsLoading(false); // <--- Clear Loading State
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px', border: '1px solid #ccc' }}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} // <--- Add Type
                    required 
                    style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px' }}
                />
                <input 
                    type="password" 
                    placeholder="Password" 
                    value={password} 
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} // <--- Add Type
                    required 
                    style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px' }}
                />
                <button 
                    type="submit" 
                    disabled={isLoading} // <--- Disable button when loading
                    style={{ padding: '10px 20px', width: '100%' }}
                >
                    {isLoading ? 'Signing In...' : 'Sign In'}
                </button>
            </form>
            {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
            <p style={{ marginTop: '15px' }}>
                Don't have an account? <Link to="/register">Register here</Link>
            </p>
        </div>
    );
};

export default LoginPage;