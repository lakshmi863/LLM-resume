// server/controllers/profileController.js
import Profile from '../models/Profile.js'; // Note the .js extension

// @desc     Get current user's profile
// @route    GET /api/profile
// @access   Private
export const getProfile = async (req, res) => { // Use named export
    try {
        const profile = await Profile.findOne({ user: req.user.id }).populate('user', ['email']);

        if (!profile) {
            return res.status(404).json({ msg: 'Profile not found for this user' });
        }

        res.json(profile);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @desc     Create or update user profile
// @route    POST /api/profile
// @access   Private
export const createOrUpdateProfile = async (req, res) => { // Use named export
    const {
        firstName, lastName, email, phone, linkedin, github,
        professionalSummary, skills, experience, education
    } = req.body;

    const profileFields = {};
    profileFields.user = req.user.id;

    if (firstName) profileFields.firstName = firstName;
    if (lastName) profileFields.lastName = lastName;
    if (email) profileFields.email = email;
    if (phone) profileFields.phone = phone;
    if (linkedin) profileFields.linkedin = linkedin;
    if (github) profileFields.github = github;
    if (professionalSummary) profileFields.professionalSummary = professionalSummary;

    if (skills) {
        profileFields.skills = Array.isArray(skills)
            ? skills.map(skill => skill.trim()).filter(skill => skill !== '')
            : skills.split(',').map(skill => skill.trim()).filter(skill => skill !== '');
    } else {
        profileFields.skills = [];
    }

    profileFields.experience = experience || [];
    profileFields.education = education || [];

    try {
        let profile = await Profile.findOne({ user: req.user.id });

        if (profile) {
            profile = await Profile.findOneAndUpdate(
                { user: req.user.id },
                { $set: profileFields },
                { new: true, upsert: true, setDefaultsOnInsert: true }
            );
            return res.json(profile);
        }

        profile = new Profile(profileFields);
        await profile.save();
        res.json(profile);

    } catch (err) {
        console.error(err.message);
        if (err.name === 'ValidationError') {
            return res.status(400).json({ msg: err.message });
        }
        res.status(500).send('Server Error');
    }
};

// @desc     Delete user profile
// @route    DELETE /api/profile
// @access   Private
export const deleteProfile = async (req, res) => { // Use named export
    try {
        await Profile.findOneAndRemove({ user: req.user.id });
        res.json({ msg: 'Profile deleted' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};