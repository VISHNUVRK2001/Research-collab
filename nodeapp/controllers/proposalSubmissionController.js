const ProposalSubmission = require('../models/proposalSubmission');

const getAllProposalSubmissions = async (req, res) => {
    try {
        const { 
            page = 1, 
            pageSize = 5, 
            searchValue = '', 
            sortBy = 'submissionDate', 
            sortValue = -1, 
            statusFilter = -1 
        } = req.body;

        const skip = (page - 1) * pageSize;

        // 1. Build the initial match stage (Filter by status and soft delete)
        let matchStage = { isDeleted: false };
        if (Number(statusFilter) !== -1) {
            matchStage.status = Number(statusFilter);
        }

        // 2. Define the Pipeline
        const pipeline = [
            { $match: matchStage },
            
            // Join with ResearchAreaProfile collection
            {
                $lookup: {
                    from: 'researchareaprofiles', // The actual collection name in MongoDB
                    localField: 'researchProfileId',
                    foreignField: '_id',
                    as: 'researchProfile'
                }
            },

            // Convert researchProfile array to an object
            { $unwind: '$researchProfile' },

            // 3. Search logic (Search in Proposal fields AND Joined Profile fields)
            ...(searchValue ? [{
                $match: {
                    $or: [
                        { userName: { $regex: searchValue, $options: 'i' } },
                        { 'researchProfile.fieldOfStudy': { $regex: searchValue, $options: 'i' } },
                        { 'researchProfile.title': { $regex: searchValue, $options: 'i' } },
                        { 'researchProfile.objective': { $regex: searchValue, $options: 'i' } }
                    ]
                }
            }] : []),

            // 4. Use Facets to get both total count and paginated data in one query
            {
                $facet: {
                    metadata: [{ $count: 'total' }],
                    data: [
                        { $sort: { [sortBy]: sortValue } },
                        { $skip: skip },
                        { $limit: Number(pageSize) }
                    ]
                }
            }
        ];

        const result = await ProposalSubmission.aggregate(pipeline);

        // 5. Format Response
        const total = result[0].metadata[0]?.total || 0;
        const submissions = result[0].data;

        res.status(200).json({ 
            data: submissions, 
            total 
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getSubmissionsByUserId = async (req, res) => {
    try {
        const submissions = await ProposalSubmission.find({ userId: req.params.userId }).populate('researchProfileId');
        res.status(200).json(submissions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProposalSubmissionById = async (req, res) => {
    try {
        const submission = await ProposalSubmission.findById(req.params.id).populate('researchProfileId');
        if (submission) {
            res.status(200).json(submission);
        } else {
            res.status(404).json({ message: 'Cannot find any proposal submission' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addProposalSubmission = async (req, res) => {
    try {
        await ProposalSubmission.create({...req.body, userId: req.user?._id, userName: req.user?.username});
        res.status(200).json({ message: 'Proposal submission added successfully' });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: error.message });
    }
};

const updateProposalSubmission = async (req, res) => {
    try {
        const submission = await ProposalSubmission.findByIdAndUpdate(req.params.id, req.body);
        if (submission) {
            res.status(200).json({ message: 'Proposal submission updated successfully' });
        } else {
            res.status(404).json({ message: 'Submission not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProposalSubmission = async (req, res) => {
    try {
        const submission = await ProposalSubmission.findByIdAndDelete(req.params.id);
        if (submission) {
            res.status(200).json({ message: 'Proposal submission deleted successfully' });
        } else {
            res.status(404).json({ message: 'Submission not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllProposalSubmissions,
    getSubmissionsByUserId,
    getProposalSubmissionById,
    addProposalSubmission,
    updateProposalSubmission,
    deleteProposalSubmission
};