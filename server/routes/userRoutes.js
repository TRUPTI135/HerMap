// user routes 
// server/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getIncidents } = require('../controllers/userController');

// GET /api/user/incidents
router.get('/incidents', getIncidents);

module.exports = router;