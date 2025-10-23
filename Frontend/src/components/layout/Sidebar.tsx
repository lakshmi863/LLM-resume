// src/components/layout/Sidebar.jsx
//import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
    { name: 'Profile', path: '/profile' },
    { name: 'Resumes', path: '/resumes' },
    { name: 'Cover Letters', path: '/cover-letters' },
    { name: 'Document Tailor', path: '/tailor' }, // Core LLM feature
    { name: 'Skills', path: '/skills' },
    { name: 'Job Applications', path: '/applications' },
];

const Sidebar = () => {
    return (
        <div style={{ width: '250px', backgroundColor: '#2c3e50', color: 'white', height: '100vh', padding: '20px', position: 'fixed' }}>
            <h3 style={{ marginBottom: '30px' }}>Resume Wizard</h3>
            <nav>
                {navItems.map(item => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'block',
                            padding: '10px 0',
                            marginBottom: '10px',
                            color: isActive ? '#f39c12' : 'white', // Highlight active link
                            textDecoration: 'none',
                            fontWeight: isActive ? 'bold' : 'normal'
                        })}
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;