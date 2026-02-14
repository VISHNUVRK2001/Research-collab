const config = require('../config/config.json');
const express = require('express');
const router = express.Router();
const researchAreaProfileController = require('../controllers/researchAreaProfileController');
const { validateToken, roleValidation } = require('../authUtils');

// Everyone can view
router.get('/getAll', validateToken, researchAreaProfileController.getAllResearchAreaProfiles);

// Only Mentors and Admins can Add/Update/Delete
router.post('/add', 
    validateToken, 
    roleValidation(config.PERMISSIONS.MENTOR_AND_ABOVE), 
    researchAreaProfileController.addResearchAreaProfile
);
router.put('/update/:id', 
    validateToken, 
    roleValidation(config.PERMISSIONS.MENTOR_AND_ABOVE), 
    researchAreaProfileController.updateResearchAreaProfile
);
router.delete('/delete/:id', 
    validateToken, 
    roleValidation(config.PERMISSIONS.MENTOR_AND_ABOVE), 
    researchAreaProfileController.deleteResearchAreaProfile
);

module.exports = router;