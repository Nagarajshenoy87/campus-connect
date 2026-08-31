const express = require('express');
const router = express.Router();
const {
  getCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany
} = require('../controllers/companyController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/', getCompanies);
router.get('/:id', getCompanyById);
router.post('/', protect, authorizeRoles('admin'), createCompany);
router.put('/:id', protect, authorizeRoles('admin'), updateCompany);
router.delete('/:id', protect, authorizeRoles('admin'), deleteCompany);

module.exports = router;
