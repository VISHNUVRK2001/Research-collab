const config = require('../config/config.json');
const express = require('express');
const router = express.Router();
const controller = require('../controllers/researchAreaProfileController');
const { validateToken, roleValidation } = require('../authUtils');

// Shared: View Topics (LEVEL_3)
router.get('/getAll', validateToken, roleValidation("LEVEL_3"), controller.getAllResearchAreaProfiles);

// Mentor Only: Manage Topics (LEVEL_1)
router.post('/add', validateToken, roleValidation("LEVEL_1"), controller.addResearchAreaProfile);
router.put('/update/:id', validateToken, roleValidation("LEVEL_1"), controller.updateResearchAreaProfile);
router.delete('/delete/:id', validateToken, roleValidation("LEVEL_1"), controller.deleteResearchAreaProfile);

module.exports = router;