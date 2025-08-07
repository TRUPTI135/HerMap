// admin routes 
// server/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../controllers/adminController');

// GET /api/admin/analytics
router.get('/analytics', getAnalytics);

module.exports = router;