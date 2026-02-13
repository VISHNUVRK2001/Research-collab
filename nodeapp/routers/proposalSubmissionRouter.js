const express = require('express');
const router = express.Router();
const proposalSubmissionController = require('../controllers/proposalSubmissionController');
const { validateToken, roleValidation } = require('../authUtils');
const upload = require('../middleware/upload');

router.post('/getAll', validateToken, roleValidation(['mentor']), proposalSubmissionController.getAllProposalSubmissions);
router.get('/getById/:id', validateToken, proposalSubmissionController.getProposalSubmissionById);
router.get('/getByUser', validateToken, proposalSubmissionController.getSubmissionsByUserId);
router.get('/profileIds/getByUser', validateToken, proposalSubmissionController.getSubmissionProfileIdsByUser);
router.post('/add', 
    validateToken, 
    roleValidation(['mentor', 'researcher']), 
    upload.single('proposalFile'), // This captures the file from 'proposalFile' field
    proposalSubmissionController.addProposalSubmission
);
router.get('/view-proposalFile/:id', validateToken, proposalSubmissionController.viewProposalFile);
router.put('/update/:id', validateToken, roleValidation(['mentor', 'researcher']), proposalSubmissionController.updateProposalSubmission);
router.delete('/delete/:id', validateToken, roleValidation(['mentor', 'researcher']), proposalSubmissionController.deleteProposalSubmission);

module.exports = router;