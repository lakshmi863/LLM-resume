// Frontend/src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; 
// Use the new ProtectedRoute
import ProtectedRoute from './components/shared/ProtectedRoute'; 
import DashboardLayout from './components/layout/DashboardLayout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import TailorDocumentPage from './pages/TailorDocumentPage';


const AppRoutes: React.FC = () => {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* The main route uses ProtectedRoute to check auth */}
            <Route path="/" element={<ProtectedRoute element={DashboardLayout} />}> 
                {/* Nested routes are rendered inside DashboardLayout's <Outlet /> */}
                <Route index element={<Navigate to="/tailor" replace />} /> 
                <Route path="profile" element={<ProfilePage />} />
                <Route path="tailor" element={<TailorDocumentPage />} />
                {/* Add more routes here */}
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

const App: React.FC = () => (
    <Router>
        {/* RE-ENABLE AuthProvider HERE */}
        <AuthProvider> 
            <AppRoutes />
        </AuthProvider>
    </Router>
);

export default App;