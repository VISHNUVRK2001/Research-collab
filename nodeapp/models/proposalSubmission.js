const mongoose = require('mongoose');

const proposalSubmissionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    userName: {
        type: String,
        required: true
    },
    researchProfileId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ResearchAreaProfile',
        required: true
    },
    submissionDate: {
        type: Date,
        required: true
    },
    priorExperience: {
        type: String,
        required: true
    },
    proposalSummary: {
        type: String,
        required: true
    },
    contributionPlan: {
        type: String,
        required: true
    },
    expectedTimeline: {
        type: String,
        required: true
    },
    status: {
        type: Number,
        default: 1
    },
    proposalFile: {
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
});

module.exports = mongoose.model('ProposalSubmission', proposalSubmissionSchema);
