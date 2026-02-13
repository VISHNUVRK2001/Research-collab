const ProposalSubmission = require('../models/proposalSubmission');
const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
const dotenv = require('dotenv');

dotenv.config();

const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECRET_KEY,
    }
});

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

        // 1. Build the initial match stage (Ensure we only get non-deleted records)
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
                    from: 'researchareaprofiles', 
                    localField: 'researchProfileId',
                    foreignField: '_id',
                    as: 'researchProfile'
                }
            },

            // Convert researchProfile array to an object
            { $unwind: '$researchProfile' },

            // 3. Search logic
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

            // 4. Use Facets for pagination and count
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
        // Filter by isDeleted: false
        const submissions = await ProposalSubmission.find({ 
            userId: req.user._id, 
            isDeleted: false 
        }).populate('researchProfileId');
        
        res.status(200).json(submissions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getSubmissionProfileIdsByUser = async (req, res) => {
    try {
        // Filter by isDeleted: false
        const submissions = await ProposalSubmission.find({ 
            userId: req.user._id, 
            isDeleted: false 
        }).select('researchProfileId');
        
        res.status(200).json(submissions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProposalSubmissionById = async (req, res) => {
    try {
        // Use findOne to check for ID and isDeleted status
        const submission = await ProposalSubmission.findOne({ 
            _id: req.params.id, 
            isDeleted: false 
        }).populate('researchProfileId');

        if (submission) {
            res.status(200).json(submission);
        } else {
            res.status(404).json({ message: 'Cannot find any proposal submission' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const viewProposalFile = async (req, res) => {
    try {
        // Ensure file is not deleted before streaming
        const submission = await ProposalSubmission.findOne({ 
            _id: req.params.id, 
            isDeleted: false 
        });

        if (!submission) return res.status(404).json({ message: "File not found or has been deleted" });

        const fileKey = submission.proposalFile.split('.com/')[1];
        console.log(fileKey);
        const command = new GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: fileKey,
        });

        const response = await s3Client.send(command);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="proposal.pdf"');

        response.Body.pipe(res);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error retrieving file from storage" });
    }
};

const addProposalSubmission = async (req, res) => {
    try {
        const proposalData = {
            ...req.body,
            userId: req.user?._id,
            userName: req.user?.username,
            proposalFile: req.file ? req.file.location : null,
            submissionDate: new Date(),
            isDeleted: false // Explicitly set for new records
        };

        await ProposalSubmission.create(proposalData);
        res.status(200).json({ message: 'Proposal submission added successfully' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};

const updateProposalSubmission = async (req, res) => {
    try {
        // Only update if document is not soft-deleted
        const submission = await ProposalSubmission.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false }, 
            req.body,
            { new: true }
        );

        if (submission) {
            res.status(200).json({ message: 'Proposal submission updated successfully' });
        } else {
            res.status(404).json({ message: 'Submission not found or already deleted' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProposalSubmission = async (req, res) => {
    try {
        // Logic for Soft Delete: update isDeleted and deletedAt fields
        const submission = await ProposalSubmission.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false }, 
            { 
                isDeleted: true, 
                deletedAt: new Date() 
            },
            { new: true }
        );

        if (submission) {
            res.status(200).json({ message: 'Proposal submission deleted successfully' });
        } else {
            res.status(404).json({ message: 'Submission not found or already deleted' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllProposalSubmissions,
    getSubmissionsByUserId,
    getProposalSubmissionById,
    getSubmissionProfileIdsByUser,
    viewProposalFile,
    addProposalSubmission,
    updateProposalSubmission,
    deleteProposalSubmission
};