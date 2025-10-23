// Frontend/src/components/layout/DashboardLayout.tsx
import React from 'react';
import { Outlet } from 'react-router-dom'; // <-- MUST import Outlet correctly
import Sidebar from './Sidebar.js';
import Header from './Header.js';

const DashboardLayout: React.FC = () => {
    // This style pushes the content to the right of the fixed sidebar
    const contentStyle = {
        marginLeft: '250px', // Matches Sidebar width
        minHeight: '100vh',
        backgroundColor: '#f4f7f6'
    };

    return (
        <div>
            <Sidebar />
            <div style={contentStyle}>
                <Header />
                <main style={{ padding: '20px' }}>
                    {/* The Outlet renders the currently active nested route (e.g., ProfilePage) */}
                    <Outlet /> 
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;