const config = require('../config/config.json');
const express = require('express');
const router = express.Router();
const controller = require('../controllers/proposalSubmissionController');
const { validateToken, roleValidation } = require('../authUtils');
const upload = require('../middleware/upload');

// Shared: Submitting and viewing own data (LEVEL_3)
router.get('/getByUser', validateToken, roleValidation("LEVEL_3"), controller.getSubmissionsByUserId);
router.get('/profileIds/getByUser', validateToken, roleValidation("LEVEL_3"), controller.getSubmissionProfileIdsByUser);
router.post('/add', validateToken, roleValidation("LEVEL_3"), upload.single('proposalFile'), controller.addProposalSubmission);

// Mentor Only: Master review list (LEVEL_1)
router.post('/getAll', validateToken, roleValidation("LEVEL_1"), controller.getAllProposalSubmissions);

module.exports = router;