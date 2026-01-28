import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 50
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        select: false  // Don't include password in queries by default
    },
    role: {
        type: String,
        enum: ['Instructor', 'User', 'Admin'],
        default: 'User',
        required: true
    },
    avatar: {
        type: String,  // Cloudinary public_id (legacy/general)
        default: null
    },
    profileImage: {
        type: String,  // Dedicated Cloudinary public_id for profile
        default: null
    },
    isActive: {
        type: Boolean,
        default: true
    },

    // LMS-specific fields
    enrolledCourses: [{
        courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
        enrolledAt: { type: Date, default: Date.now }
    }],

}, {
    timestamps: true,
});

// Hash password before saving
userSchema.pre('save', async function () {
    // Only hash the password if it has been modified (or is new)
    if (!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare password for login
userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        return await bcrypt.compare(candidatePassword, this.password);
    } catch (error) {
        throw new Error('Error comparing passwords');
    }
};

const User = mongoose.model('User', userSchema);
export default User;
