// Frontend/src/components/layout/Header.tsx
import React from 'react';
import { useAuth } from '../../context/AuthContext'; // Ensure .tsx extension

const Header: React.FC = () => { // <--- ADD TYPE
    const { user, logout } = useAuth();
    
    // Type checking is now happy because `user` is of type `User` which has `name` and `email`.
    // We use the null-coalescing operator to ensure 'User' is displayed if `user` is null.
    const userName = user?.name || user?.email?.split('@')[0] || 'User';

    return (
        <header style={{ 
            padding: '15px 30px', 
            backgroundColor: 'white', 
            borderBottom: '1px solid #eee', 
            display: 'flex', 
            justifyContent: 'flex-end',
            alignItems: 'center'
        }}>
            <span style={{ marginRight: '20px' }}>Welcome, **{userName}**</span>
            <button 
                onClick={logout} 
                style={{ padding: '8px 15px', backgroundColor: '#e74c3c', color: 'white', border: 'none', cursor: 'pointer' }}
            >
                Logout
            </button>
        </header>
    );
};

export default Header;