import React from 'react'; // Only import React
import type { ComponentType } from 'react'; // <--- FIX APPLIED
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

// Define a type for a component passed as a prop
interface ProtectedRouteProps {
    element: ComponentType<any>;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ element: Element }) => {
    const { isAuthenticated, isLoading } = useAuth();
    
    // 1. Show a loading state while auth is checked
    if (isLoading) {
        return <LoadingSpinner message="Authenticating User..." />;
    }

    // 2. If authenticated, render the component passed to it
    if (isAuthenticated) {
        // Because this component is used as a Route element within the Router, 
        // we render the Element (which is usually DashboardLayout)
        return <Element />;
    }

    // 3. If not authenticated, redirect to the login page
    return <Navigate to="/login" replace />;
};

export default ProtectedRoute;