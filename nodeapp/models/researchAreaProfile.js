const mongoose = require('mongoose');

const researchAreaProfileSchema = new mongoose.Schema({
    mentorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    fieldOfStudy: {
        type: String,
        required: true,
        text: true
    },
    objective: {
        type: String,
        required: true
    },
    collaborationType: {
        type: String,
        required: true,
        enum: ['short-term', 'long-term', 'thesis support', 'publication-only']
    },
    expectedOutcome: {
        type: String,
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    }
    // -----------------------------
}, { timestamps: true });

module.exports = mongoose.model('ResearchAreaProfile', researchAreaProfileSchema);

