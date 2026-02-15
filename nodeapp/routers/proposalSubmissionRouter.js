const express = require('express');
const router = express.Router();
const controller = require('../controllers/proposalSubmissionController');
const { validateToken, roleValidation } = require('../authUtils');
const upload = require('../middleware/upload');

// Mentor Only: View all submissions for review
router.post('/getAll', validateToken, roleValidation("LEVEL_1"), controller.getAllProposalSubmissions);

// Researcher Only: View own submissions
router.get('/getByUser', validateToken, roleValidation("LEVEL_2"), controller.getSubmissionsByUserId);
router.get('/profileIds/getByUser', validateToken, roleValidation("LEVEL_2"), controller.getSubmissionProfileIdsByUser);

// Shared (Both): Add, View specific, and Update Status (Accept/Reject)
router.get('/getById/:id', validateToken, roleValidation("LEVEL_3"), controller.getProposalSubmissionById);
router.post('/add', validateToken, roleValidation("LEVEL_2"), upload.single('proposalFile'), controller.addProposalSubmission);
router.put('/update/:id', validateToken, roleValidation("LEVEL_2"), upload.single('proposalFile'), controller.updateProposalSubmission);
router.put('/updateStatus/:id', validateToken, roleValidation("LEVEL_1"), controller.updateProposalStatus);
router.delete('/delete/:id', validateToken, roleValidation("LEVEL_2"), controller.deleteProposalSubmission);

module.exports = router;