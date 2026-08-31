const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob
} = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/', protect, authorizeRoles('admin'), createJob);
router.put('/:id', protect, authorizeRoles('admin'), updateJob);
router.delete('/:id', protect, authorizeRoles('admin'), deleteJob);

module.exports = router;
