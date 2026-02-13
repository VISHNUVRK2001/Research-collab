const ProposalSubmission = require('../models/proposalSubmission');
const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
const config = require('../config/config.json');
const messages = require('../config/messages.json');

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
            page = config.PAGINATION.DEFAULT_PAGE, 
            pageSize = config.PAGINATION.DEFAULT_PAGE_SIZE, 
            searchValue = '', 
            sortBy = config.PROPOSAL_DEFAULTS.SORT_BY, 
            sortValue = config.PROPOSAL_DEFAULTS.SORT_ORDER, 
            statusFilter = config.PROPOSAL_DEFAULTS.STATUS_FILTER_ALL 
        } = req.body;

        const skip = (page - 1) * pageSize;

        // 1. Build the initial match stage
        let matchStage = { isDeleted: false };
        if (Number(statusFilter) !== config.PROPOSAL_DEFAULTS.STATUS_FILTER_ALL) {
            matchStage.status = Number(statusFilter);
        }

        // 2. Define the Pipeline
        const pipeline = [
            { $match: matchStage },
            {
                $lookup: {
                    from: 'researchareaprofiles', 
                    localField: 'researchProfileId',
                    foreignField: '_id',
                    as: 'researchProfile'
                }
            },
            { $unwind: '$researchProfile' },

            // 3. Search logic using config regex options
            ...(searchValue ? [{
                $match: {
                    $or: [
                        { userName: { $regex: searchValue, $options: config.SEARCH.REGEX_OPTIONS } },
                        { 'researchProfile.fieldOfStudy': { $regex: searchValue, $options: config.SEARCH.REGEX_OPTIONS } },
                        { 'researchProfile.title': { $regex: searchValue, $options: config.SEARCH.REGEX_OPTIONS } },
                        { 'researchProfile.objective': { $regex: searchValue, $options: config.SEARCH.REGEX_OPTIONS } }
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
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const getSubmissionsByUserId = async (req, res) => {
    try {
        // Fetch from query params for GET request
        const page = parseInt(req.query.page) || config.PAGINATION.DEFAULT_PAGE;
        const pageSize = parseInt(req.query.pageSize) || config.PAGINATION.DEFAULT_PAGE_SIZE;
        const search = req.query.search || "";

        const skip = (page - 1) * pageSize;

        const pipeline = [
            // 1. Match user's own non-deleted records
            { 
                $match: { 
                    userId: req.user._id, 
                    isDeleted: false 
                } 
            },
            
            // 2. Join with ResearchAreaProfile
            {
                $lookup: {
                    from: 'researchareaprofiles',
                    localField: 'researchProfileId',
                    foreignField: '_id',
                    as: 'researchProfile'
                }
            },
            { $unwind: '$researchProfile' },

            // 3. Search filter (matching title or field of study)
            ...(search ? [{
                $match: {
                    $or: [
                        { 'researchProfile.title': { $regex: search, $options: config.SEARCH.REGEX_OPTIONS } },
                        { 'researchProfile.fieldOfStudy': { $regex: search, $options: config.SEARCH.REGEX_OPTIONS } }
                    ]
                }
            }] : []),

            // 4. Facet for Pagination and Total Count
            {
                $facet: {
                    metadata: [{ $count: 'total' }],
                    data: [
                        { $sort: { submissionDate: config.PROPOSAL_DEFAULTS.SORT_ORDER } },
                        { $skip: skip },
                        { $limit: pageSize }
                    ]
                }
            }
        ];

        const result = await ProposalSubmission.aggregate(pipeline);

        const total = result[0].metadata[0]?.total || 0;
        const submissions = result[0].data;

        res.status(200).json({
            submissions,
            total,
            totalPages: Math.ceil(total / pageSize),
            currentPage: page
        });
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const getSubmissionProfileIdsByUser = async (req, res) => {
    try {
        const submissions = await ProposalSubmission.find({ 
            userId: req.user._id, 
            isDeleted: false 
        }).select('researchProfileId');
        
        res.status(200).json(submissions);
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const getProposalSubmissionById = async (req, res) => {
    try {
        const submission = await ProposalSubmission.findOne({ 
            _id: req.params.id, 
            isDeleted: false 
        }).populate('researchProfileId');

        if (submission) {
            res.status(200).json(submission);
        } else {
            res.status(404).json({ message: messages.PROPOSAL.NOT_FOUND });
        }
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const viewProposalFile = async (req, res) => {
    try {
        const submission = await ProposalSubmission.findOne({ 
            _id: req.params.id, 
            isDeleted: false 
        });

        if (!submission) return res.status(404).json({ message: messages.PROPOSAL.FILE_NOT_FOUND });

        const fileKey = submission.proposalFile.split('.com/')[1];
        
        const command = new GetObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: fileKey,
        });

        const response = await s3Client.send(command);

        res.setHeader('Content-Type', config.FILE_SETTINGS.PDF_CONTENT_TYPE);
        res.setHeader('Content-Disposition', config.FILE_SETTINGS.PDF_DISPOSITION);

        response.Body.pipe(res);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: messages.PROPOSAL.S3_RETRIEVAL_ERROR });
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
            isDeleted: false
        };

        await ProposalSubmission.create(proposalData);
        res.status(200).json({ message: messages.PROPOSAL.ADD_SUCCESS });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const updateProposalSubmission = async (req, res) => {
    try {
        const submission = await ProposalSubmission.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false }, 
            req.body,
            { new: true }
        );

        if (submission) {
            res.status(200).json({ message: messages.PROPOSAL.UPDATE_SUCCESS });
        } else {
            res.status(404).json({ message: messages.PROPOSAL.NOT_FOUND });
        }
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const deleteProposalSubmission = async (req, res) => {
    try {
        const submission = await ProposalSubmission.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false }, 
            { 
                isDeleted: true, 
                deletedAt: new Date() 
            },
            { new: true }
        );

        if (submission) {
            res.status(200).json({ message: messages.PROPOSAL.DELETE_SUCCESS });
        } else {
            res.status(404).json({ message: messages.PROPOSAL.NOT_FOUND });
        }
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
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