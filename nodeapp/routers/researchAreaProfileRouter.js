const express = require('express');
const router = express.Router();
const controller = require('../controllers/researchAreaProfileController');
const { validateToken, roleValidation } = require('../authUtils');

// Shared (Both): View topics
router.get('/getAll', validateToken, roleValidation("LEVEL_3"), controller.getAllResearchAreaProfiles);
router.get('/getById/:id', validateToken, roleValidation("LEVEL_3"), controller.getResearchAreaProfileById);
router.get('/getByMentor/:mentorId', validateToken, roleValidation("LEVEL_3"), controller.getResearchAreaProfilesByMentorId);

// Mentor Only: Manage topics
router.post('/add', validateToken, roleValidation("LEVEL_1"), controller.addResearchAreaProfile);
router.put('/update/:id', validateToken, roleValidation("LEVEL_1"), controller.updateResearchAreaProfile);
router.delete('/delete/:id', validateToken, roleValidation("LEVEL_1"), controller.deleteResearchAreaProfile);

module.exports = router;