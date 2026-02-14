const config = require('../config/config.json');
const express = require('express');
const router = express.Router();
const proposalSubmissionController = require('../controllers/proposalSubmissionController');
const { validateToken, roleValidation } = require('../authUtils');
const upload = require('../middleware/upload');

// Shared: BOTH can submit, view their own data, and check status
router.get('/getByUser', validateToken, roleValidation(config.REQUIRED_LEVELS.BOTH), proposalSubmissionController.getSubmissionsByUserId);
router.get('/profileIds/getByUser', validateToken, roleValidation(config.REQUIRED_LEVELS.BOTH), proposalSubmissionController.getSubmissionProfileIdsByUser);
router.post('/add', validateToken, roleValidation(config.REQUIRED_LEVELS.BOTH), upload.single('proposalFile'), proposalSubmissionController.addProposalSubmission);

// Mentor Only: Review master list of all proposals
router.post('/getAll', validateToken, roleValidation(config.REQUIRED_LEVELS.MENTOR_ONLY), proposalSubmissionController.getAllProposalSubmissions);

module.exports = router;    