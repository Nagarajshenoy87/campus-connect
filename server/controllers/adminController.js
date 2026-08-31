const User = require('../models/User');
const Company = require('../models/Company');
const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get summary statistics for Admin dashboard
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalCompanies = await Company.countDocuments({});
    const activeJobs = await Job.countDocuments({ status: 'Active' });
    const totalApplications = await Application.countDocuments({});

    res.json({
      totalStudents,
      totalCompanies,
      activeJobs,
      totalApplications
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get summary statistics for Student dashboard
// @route   GET /api/users/student-stats
// @access  Private/Student
const getStudentStats = async (req, res) => {
  try {
    const studentId = req.user._id;

    const availableJobs = await Job.countDocuments({ status: 'Active' });
    const myApplications = await Application.find({ student: studentId });

    const appliedJobs = myApplications.length;
    const shortlisted = myApplications.filter((app) => app.status === 'Shortlisted').length;
    const selected = myApplications.filter((app) => app.status === 'Selected').length;

    res.json({
      availableJobs,
      appliedJobs,
      shortlisted,
      selected
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAdminStats,
  getStudentStats
};
