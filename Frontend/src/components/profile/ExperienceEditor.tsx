// src/components/profile/ExperienceEditor.tsx
import React from 'react';

// Define the structure of an Experience entry (must match Mongoose model)
interface ExperienceEntry { 
    title: string; 
    company: string; 
    location?: string;
    startDate: string; // Using string for date input fields
    endDate?: string;  // Optional, can be 'Present' or a date string
    description: string[]; // Array of bullet points
}

interface ExperienceEditorProps {
    experience: ExperienceEntry[];
    onUpdate: (newExperience: ExperienceEntry[]) => void;
    onAdd: () => void;
    onDelete: (index: number) => void;
}

const ExperienceEditor: React.FC<ExperienceEditorProps> = ({ experience, onUpdate, onAdd, onDelete }) => {
    
    // 1. Handle changes to non-array fields (title, company, dates, etc.)
    const handleFieldChange = (index: number, field: keyof ExperienceEntry, value: string) => {
        const newExperience = [...experience];
        // Ensure we can set the field, even if it's optional
        (newExperience[index] as any)[field] = value; 
        onUpdate(newExperience);
    };

    // 2. Handle changes to the nested description array (bullet points)
    const handleDescriptionChange = (expIndex: number, descIndex: number, value: string) => {
        const newExperience = [...experience];
        newExperience[expIndex].description[descIndex] = value;
        onUpdate(newExperience);
    };

    // 3. Handle adding a new bullet point to an experience entry
    const handleAddDescription = (expIndex: number) => {
        const newExperience = [...experience];
        newExperience[expIndex].description.push('');
        onUpdate(newExperience);
    };

    // 4. Handle deleting a bullet point from an experience entry
    const handleDeleteDescription = (expIndex: number, descIndex: number) => {
        const newExperience = [...experience];
        newExperience[expIndex].description = newExperience[expIndex].description.filter((_, i) => i !== descIndex);
        onUpdate(newExperience);
    };

    return (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
            {experience.map((exp, expIndex) => (
                <div key={expIndex} style={{ 
                    marginBottom: '30px', 
                    padding: '20px', 
                    border: '1px solid #eee', 
                    borderRadius: '4px',
                    backgroundColor: '#f7f7f7'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h5 style={{ margin: 0 }}>Experience #{expIndex + 1}</h5>
                        <button 
                            type="button" 
                            onClick={() => onDelete(expIndex)} 
                            style={{ backgroundColor: 'red', color: 'white', padding: '5px 10px', border: 'none', cursor: 'pointer' }}
                        >
                            Delete Job
                        </button>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
                        <input 
                            placeholder="Job Title" 
                            value={exp.title} 
                            onChange={(e) => handleFieldChange(expIndex, 'title', e.target.value)} 
                            required 
                        />
                        <input 
                            placeholder="Company" 
                            value={exp.company} 
                            onChange={(e) => handleFieldChange(expIndex, 'company', e.target.value)} 
                            required 
                        />
                        <input 
                            placeholder="Location (City, State)" 
                            value={exp.location || ''} 
                            onChange={(e) => handleFieldChange(expIndex, 'location', e.target.value)} 
                        />
                        <input 
                            type="text" // Keep as text for easy input, but use ISO date format if possible
                            placeholder="Start Date (YYYY-MM-DD)" 
                            value={exp.startDate} 
                            onChange={(e) => handleFieldChange(expIndex, 'startDate', e.target.value)} 
                            required 
                        />
                        <input 
                            type="text" 
                            placeholder="End Date (YYYY-MM-DD or 'Present')" 
                            value={exp.endDate || ''} 
                            onChange={(e) => handleFieldChange(expIndex, 'endDate', e.target.value)} 
                        />
                    </div>
                    
                    <h6 style={{ marginTop: '20px', marginBottom: '10px' }}>Bullet Points:</h6>
                    
                    {exp.description.map((desc, descIndex) => (
                        <div key={descIndex} style={{ display: 'flex', gap: '5px', marginBottom: '8px' }}>
                            <input
                                placeholder={`Bullet Point ${descIndex + 1}`}
                                value={desc}
                                onChange={(e) => handleDescriptionChange(expIndex, descIndex, e.target.value)}
                                style={{ flexGrow: 1 }}
                            />
                            <button 
                                type="button" 
                                onClick={() => handleDeleteDescription(expIndex, descIndex)}
                                style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none' }}
                            >
                                X
                            </button>
                        </div>
                    ))}
                    
                    <button 
                        type="button" 
                        onClick={() => handleAddDescription(expIndex)} 
                        style={{ padding: '5px 10px', backgroundColor: '#3498db', color: 'white', marginTop: '10px' }}
                    >
                        + Add Bullet Point
                    </button>

                </div>
            ))}

            <button 
                type="button" 
                onClick={onAdd} 
                style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#2ecc71', color: 'white' }}
            >
                + Add New Work Experience
            </button>
        </div>
    );
};

export default ExperienceEditor;