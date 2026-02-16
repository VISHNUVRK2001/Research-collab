const ResearchAreaProfile = require('../models/researchAreaProfile');
const config = require('../config/config.json'); // Path to your config json
const messages = require('../config/messages.json'); // Path to your messages json

const getAllResearchAreaProfiles = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || config.PAGINATION.DEFAULT_PAGE;
        const limit = parseInt(req.query.limit) || config.PAGINATION.DEFAULT_LIMIT;
        const search = req.query.search || "";
        const sortBy = req.query.sortBy || "newest"; // newest, oldest, title-asc, title-desc
        const collaborationType = req.query.collaborationType || "";

        let searchQuery = { isDeleted: false };

        // Search Logic
        if (search) {
            searchQuery.$or = [
                { title: { $regex: search, $options: config.SEARCH.REGEX_OPTIONS } },
                { fieldOfStudy: { $regex: search, $options: config.SEARCH.REGEX_OPTIONS } },
                { objective: { $regex: search, $options: config.SEARCH.REGEX_OPTIONS } },
                { expectedOutcome: { $regex: search, $options: config.SEARCH.REGEX_OPTIONS } }
            ];
        }

        // Filter Logic
        if (collaborationType) {
            searchQuery.collaborationType = collaborationType;
        }

        // Sort Logic
        let sortOptions = { createdAt: -1 }; // Default: Newest
        if (sortBy === "oldest") sortOptions = { createdAt: 1 };
        if (sortBy === "title-asc") sortOptions = { title: 1 };
        if (sortBy === "title-desc") sortOptions = { title: -1 };

        const profiles = await ResearchAreaProfile.find(searchQuery)
            .populate('mentorId', 'username email')
            .sort(sortOptions)
            .skip((page - 1) * limit)
            .limit(limit);

        const totalRecords = await ResearchAreaProfile.countDocuments(searchQuery);

        res.status(200).json({
            profiles,
            currentPage: page,
            totalPages: Math.ceil(totalRecords / limit),
            totalRecords
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const getResearchAreaProfileById = async (req, res) => {
    try {
        const profile = await ResearchAreaProfile.findOne({
            _id: req.params.id,
            isDeleted: false
        }).populate('mentorId', 'username email');

        if (profile) {
            res.status(200).json(profile);
        } else {
            res.status(404).json({ message: messages.RESEARCH_PROFILE.NOT_FOUND });
        }
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const addResearchAreaProfile = async (req, res) => {
    try {
        await ResearchAreaProfile.create({
            ...req.body,
            mentorId: req.user?._id
        });
        res.status(200).json({ message: messages.RESEARCH_PROFILE.ADD_SUCCESS });
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const updateResearchAreaProfile = async (req, res) => {
    try {
        const profile = await ResearchAreaProfile.findOneAndUpdate(
            { _id: req.params.id, isDeleted: false },
            req.body,
            { new: true }
        );

        if (profile) {
            res.status(200).json({ message: messages.RESEARCH_PROFILE.UPDATE_SUCCESS });
        } else {
            res.status(404).json({ message: messages.RESEARCH_PROFILE.NOT_FOUND });
        }
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const deleteResearchAreaProfile = async (req, res) => {
    try {
        const profile = await ResearchAreaProfile.findByIdAndUpdate(
            req.params.id,
            {
                isDeleted: true,
                deletedAt: new Date()
            },
            { new: true }
        );

        if (profile) {
            res.status(200).json({ message: messages.RESEARCH_PROFILE.DELETE_SUCCESS });
        } else {
            res.status(404).json({ message: messages.RESEARCH_PROFILE.NOT_FOUND });
        }
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

const getResearchAreaProfilesByMentorId = async (req, res) => {
    try {
        const profiles = await ResearchAreaProfile.find({
            mentorId: req.params.mentorId,
            isDeleted: false
        }).populate('mentorId', 'username email');

        res.status(200).json(profiles);
    } catch (error) {
        res.status(500).json({ message: error.message || messages.COMMON.SERVER_ERROR });
    }
};

module.exports = {
    getAllResearchAreaProfiles,
    getResearchAreaProfileById,
    addResearchAreaProfile,
    updateResearchAreaProfile,
    deleteResearchAreaProfile,
    getResearchAreaProfilesByMentorId
};