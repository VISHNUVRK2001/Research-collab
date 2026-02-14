const config = require('../config/config.json');
const express = require('express');
const router = express.Router();
const proposalSubmissionController = require('../controllers/proposalSubmissionController');
const { validateToken, roleValidation } = require('../authUtils');
const upload = require('../middleware/upload');

// Mentors/Admins see everyone's proposals
router.post('/getAll', 
    validateToken, 
    roleValidation(config.PERMISSIONS.MENTOR_AND_ABOVE), 
    proposalSubmissionController.getAllProposalSubmissions
);

// Both Researchers and Mentors can add a proposal
router.post('/add', 
    validateToken, 
    roleValidation(config.PERMISSIONS.EVERYONE),
    upload.single('proposalFile'), 
    proposalSubmissionController.addProposalSubmission
);

// Both can update/delete their own work
router.put('/update/:id', 
    validateToken, 
    roleValidation(config.PERMISSIONS.EVERYONE), 
    proposalSubmissionController.updateProposalSubmission
);
router.delete('/delete/:id', 
    validateToken, 
    roleValidation(config.PERMISSIONS.EVERYONE), 
    proposalSubmissionController.deleteProposalSubmission
);

module.exports = router;
