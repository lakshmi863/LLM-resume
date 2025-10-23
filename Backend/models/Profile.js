// server/models/Profile.js
import mongoose from 'mongoose';

const ExperienceSchema = new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    description: [{ type: String }]
});

const EducationSchema = new mongoose.Schema({
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    location: { type: String },
    startDate: { type: Date },
    endDate: { type: Date }
});

const ProfileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    linkedin: { type: String },
    github: { type: String },
    professionalSummary: { type: String },
    skills: [{ type: String }],
    experience: [ExperienceSchema],
    education: [EducationSchema],
    createdAt: { type: Date, default: Date.now }
});

const Profile = mongoose.model('Profile', ProfileSchema); // Define the model
export default Profile; // Export the model as default