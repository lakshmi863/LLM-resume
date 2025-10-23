// src/pages/ProfilePage.tsx
//import React from 'react';
import type { FC } from 'react'; // Using type for modern compliance

// Import the functional form component
import ProfileForm from '../components/profile/ProfileForm';

const ProfilePage: FC = () => { // <--- Using the correct FC type
    return (
        <div style={{ padding: '20px' }}>
            <h2>User Profile & Resume Data</h2>
            <p style={{ marginBottom: '20px', color: '#666' }}>
                Fill in all sections accurately. This data will be used by the LLM to generate your custom documents.
            </p>
            
            {/* <-- MANDATORY CHANGE: RENDER THE ACTUAL FORM COMPONENT --> */}
            <ProfileForm />
            
        </div>
    );
};

export default ProfilePage;