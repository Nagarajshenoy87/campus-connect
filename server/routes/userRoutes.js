const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getStudents } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/students', protect, authorizeRoles('admin'), getStudents);

module.exports = router;
