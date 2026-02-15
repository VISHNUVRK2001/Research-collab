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
        type: Number, // 1: Submitted, 2: Reviewed, 3: Accepted, 4: Rejected, 5: Need Changes
        default: 1
    },
    comments: {
        type: [String],
        default: []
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