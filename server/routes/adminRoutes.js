const express = require('express');
const router = express.Router();
const { getAdminStats, getStudentStats } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/stats', protect, authorizeRoles('admin'), getAdminStats);
router.get('/student-stats', protect, authorizeRoles('student'), getStudentStats);

module.exports = router;
