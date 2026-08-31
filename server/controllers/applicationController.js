const Application = require('../models/Application');
const Job = require('../models/Job');

// @desc    Apply for a job (Student only)
// @route   POST /api/applications
// @access  Private/Student
const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({ message: 'Job ID is required' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job drive not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      student: req.user._id,
      job: jobId
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job drive' });
    }

    const application = await Application.create({
      student: req.user._id,
      job: jobId,
      status: 'Applied'
    });

    const populatedApp = await Application.findById(application._id)
      .populate({
        path: 'job',
        populate: { path: 'company' }
      })
      .populate('student', '-password');

    res.status(201).json(populatedApp);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'You have already applied for this job drive' });
    }
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get student's own applications
// @route   GET /api/applications/my-applications
// @access  Private/Student
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user._id })
      .populate({
        path: 'job',
        populate: { path: 'company' }
      })
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all applications (Admin only)
// @route   GET /api/applications
// @access  Private/Admin
const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find({})
      .populate('student', '-password')
      .populate({
        path: 'job',
        populate: { path: 'company' }
      })
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update application status (Admin only)
// @route   PUT /api/applications/:id/status
// @access  Private/Admin
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Applied', 'Shortlisted', 'Rejected', 'Selected'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(', ')}` });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    application.status = status;
    await application.save();

    const updatedApp = await Application.findById(application._id)
      .populate('student', '-password')
      .populate({
        path: 'job',
        populate: { path: 'company' }
      });

    res.json(updatedApp);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getAllApplications,
  updateApplicationStatus
};
