// src/components/llm-tools/JobDescriptionInput.tsx
import React from 'react';

interface JobDescriptionInputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    disabled: boolean;
}

const JobDescriptionInput: React.FC<JobDescriptionInputProps> = ({ value, onChange, disabled }) => {
    return (
        <div style={{ marginBottom: '20px' }}>
            <h4>Paste Job Description Here</h4>
            <textarea
                rows={10}
                cols={50}
                placeholder="Paste the full job description here..."
                value={value}
                onChange={onChange}
                disabled={disabled}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd' }}
            />
        </div>
    );
};

export default JobDescriptionInput;