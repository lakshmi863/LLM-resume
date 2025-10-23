import React from 'react';

// Define the structure of an Education entry (based on Mongoose model)
interface EducationEntry {
    degree: string;
    institution: string;
    location?: string;
    startDate?: string;
    endDate?: string;
}

interface EducationEditorProps {
    education: EducationEntry[];
    onUpdate: (newEducation: EducationEntry[]) => void;
    onAdd: () => void;
    onDelete: (index: number) => void;
}

const EducationEditor: React.FC<EducationEditorProps> = ({ education, onUpdate, onAdd, onDelete }) => {
    
    const handleChange = (index: number, field: keyof EducationEntry, value: string) => {
        const newEducation = [...education];
        (newEducation[index] as any)[field] = value;
        onUpdate(newEducation);
    };

    return (
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
            {education.map((edu, index) => (
                <div key={index} style={{ 
                    marginBottom: '20px', 
                    padding: '15px', 
                    border: '1px solid #eee', 
                    backgroundColor: '#f7f7f7'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                         <h5 style={{ margin: 0 }}>Education #{index + 1}</h5>
                         <button 
                            type="button" 
                            onClick={() => onDelete(index)} 
                            style={{ backgroundColor: 'red', color: 'white', padding: '5px 10px', border: 'none', cursor: 'pointer' }}
                        >
                            Delete
                        </button>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
                        <input 
                            placeholder="Degree/Field of Study" 
                            value={edu.degree} 
                            onChange={(e) => handleChange(index, 'degree', e.target.value)} 
                            required
                        />
                        <input 
                            placeholder="Institution" 
                            value={edu.institution} 
                            onChange={(e) => handleChange(index, 'institution', e.target.value)} 
                            required
                        />
                        <input 
                            placeholder="Location" 
                            value={edu.location || ''} 
                            onChange={(e) => handleChange(index, 'location', e.target.value)} 
                        />
                        <input 
                            placeholder="Start Date (YYYY-MM-DD)" 
                            value={edu.startDate || ''} 
                            onChange={(e) => handleChange(index, 'startDate', e.target.value)} 
                        />
                        <input 
                            placeholder="End Date (YYYY-MM-DD)" 
                            value={edu.endDate || ''} 
                            onChange={(e) => handleChange(index, 'endDate', e.target.value)} 
                        />
                    </div>
                </div>
            ))}
            <button 
                type="button" 
                onClick={onAdd} 
                style={{ marginTop: '10px', padding: '10px 20px', backgroundColor: '#3498db', color: 'white' }}
            >
                + Add New Education
            </button>
        </div>
    );
};

export default EducationEditor;