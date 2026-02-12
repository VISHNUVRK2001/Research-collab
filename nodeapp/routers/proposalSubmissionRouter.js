const express = require('express');
const router = express.Router();
const proposalSubmissionController = require('../controllers/proposalSubmissionController');
const { validateToken, roleValidation } = require('../authUtils');

router.post('/getAll', validateToken, roleValidation(['mentor']), proposalSubmissionController.getAllProposalSubmissions);
router.get('/getById/:id', validateToken, proposalSubmissionController.getProposalSubmissionById);
router.get('/getByUser/:userId', validateToken, proposalSubmissionController.getSubmissionsByUserId);
router.post('/add', validateToken, roleValidation(['mentor', 'researcher']), proposalSubmissionController.addProposalSubmission);
router.put('/update/:id', validateToken, roleValidation(['mentor', 'researcher']), proposalSubmissionController.updateProposalSubmission);
router.delete('/delete/:id', validateToken, roleValidation(['mentor', 'researcher']), proposalSubmissionController.deleteProposalSubmission);

module.exports = router;