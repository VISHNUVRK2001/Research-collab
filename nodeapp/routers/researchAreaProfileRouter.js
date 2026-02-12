const express = require('express');
const router = express.Router();
const researchAreaProfileController = require('../controllers/researchAreaProfileController');
const { validateToken, roleValidation } = require('../authUtils');

router.get('/getAll', validateToken, researchAreaProfileController.getAllResearchAreaProfiles);
router.get('/getById/:id', validateToken, researchAreaProfileController.getResearchAreaProfileById);
router.get('/getByMentor/:mentorId', validateToken, researchAreaProfileController.getResearchAreaProfilesByMentorId);
router.post('/add', validateToken, roleValidation(['mentor']), researchAreaProfileController.addResearchAreaProfile);
router.put('/update/:id', validateToken, roleValidation(['mentor']), researchAreaProfileController.updateResearchAreaProfile);
router.delete('/delete/:id', validateToken, roleValidation(['mentor']), researchAreaProfileController.deleteResearchAreaProfile);

module.exports = router;