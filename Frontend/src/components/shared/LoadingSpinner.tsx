// src/components/shared/LoadingSpinner.jsx
//import React from 'react';

const LoadingSpinner = ({ size = 40, message = "Loading..." }) => {
    // Simple inline-style spinner
    const spinnerStyle = {
        border: '4px solid rgba(0, 0, 0, 0.1)',
        borderTop: '4px solid #3498db',
        borderRadius: '50%',
        width: `${size}px`,
        height: `${size}px`,
        animation: 'spin 1s linear infinite',
        display: 'inline-block'
    };

    const keyframesStyle = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <style>{keyframesStyle}</style>
            <div style={spinnerStyle}></div>
            <p style={{ marginTop: '10px', color: '#555' }}>{message}</p>
        </div>
    );
};

export default LoadingSpinner;