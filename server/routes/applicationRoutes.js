const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus
} = require('../controllers/applicationController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.post('/', protect, authorizeRoles('student'), applyForJob);
router.get('/my-applications', protect, authorizeRoles('student'), getMyApplications);
router.get('/', protect, authorizeRoles('admin'), getAllApplications);
router.put('/:id/status', protect, authorizeRoles('admin'), updateApplicationStatus);

module.exports = router;
