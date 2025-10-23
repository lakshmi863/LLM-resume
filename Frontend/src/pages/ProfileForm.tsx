// Frontend/src/components/profile/ExperienceEditor.tsx
import React from 'react';

// Type definitions (must match ProfileData types in ProfileForm)
export interface ExperienceEntry { 
    title: string; 
    company: string; 
    location?: string;
    startDate: string; 
    endDate?: string;  
    description: string[]; 
}

interface ExperienceEditorProps {
    experience: ExperienceEntry[];
    onUpdate: (newExperience: ExperienceEntry[]) => void;
    onAdd: () => void;
    onDelete: (index: number) => void;
}

const ExperienceEditor: React.FC<ExperienceEditorProps> = ({ experience, onUpdate, onAdd, onDelete }) => {
    
    const handleFieldChange = (index: number, field: keyof ExperienceEntry, value: string) => {
        const newExperience = [...experience];
        (newExperience[index] as any)[field] = value; 
        onUpdate(newExperience);
    };

    const handleDescriptionChange = (expIndex: number, descIndex: number, value: string) => {
        const newExperience = [...experience];
        newExperience[expIndex].description[descIndex] = value;
        onUpdate(newExperience);
    };

    const handleAddDescription = (expIndex: number) => {
        const newExperience = [...experience];
        newExperience[expIndex].description.push('');
        onUpdate(newExperience);
    };

    const handleDeleteDescription = (expIndex: number, descIndex: number) => {
        const newExperience = [...experience];
        newExperience[expIndex].description = newExperience[expIndex].description.filter((_, i) => i !== descIndex);
        onUpdate(newExperience);
    };

    return (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
            {experience.map((exp, expIndex) => (
                <div key={expIndex} style={{ marginBottom: '30px', padding: '20px', border: '1px solid #eee', backgroundColor: '#f9f9f9' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <h4>Work History #{expIndex + 1}</h4>
                        <button type="button" onClick={() => onDelete(expIndex)} style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Delete</button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                        <input placeholder="Job Title" value={exp.title} onChange={(e) => handleFieldChange(expIndex, 'title', e.target.value)} style={{ padding: '8px' }} />
                        <input placeholder="Company" value={exp.company} onChange={(e) => handleFieldChange(expIndex, 'company', e.target.value)} style={{ padding: '8px' }} />
                        <input placeholder="Start Date" value={exp.startDate} onChange={(e) => handleFieldChange(expIndex, 'startDate', e.target.value)} style={{ padding: '8px' }} />
                        <input placeholder="End Date" value={exp.endDate || ''} onChange={(e) => handleFieldChange(expIndex, 'endDate', e.target.value)} style={{ padding: '8px' }} />
                    </div>
                    <h5>Job Description (Bullet Points)</h5>
                    {exp.description.map((desc, i) => (
                        <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '5px' }}>
                            <input style={{ flex: 1, padding: '8px' }} value={desc} onChange={(e) => handleDescriptionChange(expIndex, i, e.target.value)} />
                            <button type="button" onClick={() => handleDeleteDescription(expIndex, i)}>X</button>
                        </div>
                    ))}
                     <button type="button" onClick={() => handleAddDescription(expIndex)} style={{ marginTop: '5px' }}>+ Add Bullet Point</button>
                </div>
            ))}
            <button type="button" onClick={onAdd} style={{ marginTop: '15px', padding: '10px', backgroundColor: '#2ecc71', color: 'white', border: 'none', cursor: 'pointer' }}>+ Add Position</button>
        </div>
    );
};

export default ExperienceEditor;