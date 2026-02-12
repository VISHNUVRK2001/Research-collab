const ResearchAreaProfile = require('../models/researchAreaProfile');

const getAllResearchAreaProfiles = async (req, res) => {
    try {
        const page = parseInt(req.query?.page) || 1;
        const limit = parseInt(req.query?.limit) || 5;
        const search = req.query?.search || "";

        
        let searchQuery = { isDeleted: false };

        
        if (search) {
            searchQuery.$and = [
                { isDeleted: false },
                {
                    $or: [
                        { title: { $regex: search, $options: 'i' } },
                        { fieldOfStudy: { $regex: search, $options: 'i' } },
                        { objective: { $regex: search, $options: 'i' } },
                        { expectedOutcome: { $regex: search, $options: 'i' } }
                    ]
                }
            ];
        }

        // const profiles = await ResearchAreaProfile.find(searchQuery)
        //     .populate('mentorId', 'username email')
        //     .sort({ createdAt: -1 })
        //     .skip((page - 1) * limit)
        //     .limit(limit);

        const profiles = await ResearchAreaProfile.find({})
            .populate('mentorId', 'username email')

        // const totalRecords = await ResearchAreaProfile.countDocuments(searchQuery);
        res.status(200).json(profiles)
        // res.status(200).json({
        //     profiles,
        //     currentPage: page,
        //     totalPages: Math.ceil(totalRecords / limit),
        //     totalRecords
        // });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getResearchAreaProfileById = async (req, res) => {
    try {
        
        // const profile = await ResearchAreaProfile.findOne({ 
        //     _id: req.params.id, 
        //     isDeleted: false 
        // }).populate('mentorId', 'username email');

        const profile = await ResearchAreaProfile.findById(req.params.id).populate('mentorId', 'username email');
        if (profile) {
            res.status(200).json(profile);
        } else {
            res.status(404).json({ message: 'Cannot find any research area profile' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addResearchAreaProfile = async (req, res) => {
    try {
        await ResearchAreaProfile.create({...req.body, mentorId: req.user?._id});
        res.status(200).json({ message: 'Research area profile added successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateResearchAreaProfile = async (req, res) => {
    try {
        // Ensure we are updating an item that isn't soft-deleted
        // const profile = await ResearchAreaProfile.findOneAndUpdate(
        //     { _id: req.params.id, isDeleted: false }, 
        //     req.body, 
        //     { new: true }
        // );

        const profile = await ResearchAreaProfile.findByIdAndUpdate(req.params.id,
            req.body, 
            { new: true }
        );
        if (profile) {
            res.status(200).json({ message: 'Research area profile updated successfully' });
        } else {
            res.status(404).json({ message: 'Cannot find any research area profile' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const deleteResearchAreaProfile = async (req, res) => {
    try {
        // const profile = await ResearchAreaProfile.findByIdAndUpdate(
        //     req.params.id, 
        //     { 
        //         isDeleted: true,
        //         deletedAt: new Date() 
        //     }, 
        //     { new: true }
        // );

        const profile = await ResearchAreaProfile.findByIdAndDelete(req.params.id);

        if (profile) {
            res.status(200).json({ message: 'Research area profile deleted successfully' });
        } else {
            res.status(404).json({ message: 'Cannot find any research area profile' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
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
        res.status(500).json({ message: error.message });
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
