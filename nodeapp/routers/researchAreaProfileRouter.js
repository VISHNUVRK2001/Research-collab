const config = require('../config/config.json');
const express = require('express');
const router = express.Router();
const researchAreaProfileController = require('../controllers/researchAreaProfileController');
const { validateToken, roleValidation } = require('../authUtils');

// Shared: Researchers and Mentors can view
router.get('/getAll', validateToken, roleValidation(config.REQUIRED_LEVELS.BOTH), researchAreaProfileController.getAllResearchAreaProfiles);
router.get('/getById/:id', validateToken, roleValidation(config.REQUIRED_LEVELS.BOTH), researchAreaProfileController.getResearchAreaProfileById);

// Mentor Only: Manage topics
router.post('/add', validateToken, roleValidation(config.REQUIRED_LEVELS.MENTOR_ONLY), researchAreaProfileController.addResearchAreaProfile);
router.put('/update/:id', validateToken, roleValidation(config.REQUIRED_LEVELS.MENTOR_ONLY), researchAreaProfileController.updateResearchAreaProfile);
router.delete('/delete/:id', validateToken, roleValidation(config.REQUIRED_LEVELS.MENTOR_ONLY), researchAreaProfileController.deleteResearchAreaProfile);

module.exports = router;