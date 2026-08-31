const Job = require('../models/Job');

// @desc    Get all jobs (with optional search, location, jobType filters)
// @route   GET /api/jobs
// @access  Public / Authenticated
const getJobs = async (req, res) => {
  try {
    const { search, location, jobType } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (location && location !== 'All') {
      query.location = { $regex: location, $options: 'i' };
    }

    if (jobType && jobType !== 'All') {
      query.jobType = jobType;
    }

    const jobs = await Job.find(query).populate('company').sort({ createdAt: -1 });

    // If search matched company name, fallback or filter
    if (search && jobs.length === 0) {
      const allJobs = await Job.find({}).populate('company').sort({ createdAt: -1 });
      const filteredByCompany = allJobs.filter((job) =>
        job.company && job.company.name.toLowerCase().includes(search.toLowerCase())
      );
      return res.json(filteredByCompany);
    }

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single job details
// @route   GET /api/jobs/:id
// @access  Public / Authenticated
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('company');
    if (!job) {
      return res.status(404).json({ message: 'Job drive not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create job drive (Admin only)
// @route   POST /api/jobs
// @access  Private/Admin
const createJob = async (req, res) => {
  try {
    const {
      company,
      title,
      description,
      location,
      package: salaryPackage,
      requiredSkills,
      eligibilityCriteria,
      deadline,
      jobType
    } = req.body;

    if (!company || !title || !description || !location || !salaryPackage || !deadline) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Process skills into array if string passed
    let skillsArray = requiredSkills;
    if (typeof requiredSkills === 'string') {
      skillsArray = requiredSkills.split(',').map((s) => s.trim()).filter((s) => s.length > 0);
    }

    const job = await Job.create({
      company,
      title,
      description,
      location,
      package: salaryPackage,
      requiredSkills: skillsArray || [],
      eligibilityCriteria: eligibilityCriteria || 'Minimum 6.0 CGPA',
      deadline,
      jobType: jobType || 'Full-time'
    });

    const populatedJob = await Job.findById(job._id).populate('company');
    res.status(201).json(populatedJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update job drive (Admin only)
// @route   PUT /api/jobs/:id
// @access  Private/Admin
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    let skillsArray = req.body.requiredSkills;
    if (typeof req.body.requiredSkills === 'string') {
      skillsArray = req.body.requiredSkills.split(',').map((s) => s.trim()).filter((s) => s.length > 0);
    }

    job.company = req.body.company || job.company;
    job.title = req.body.title || job.title;
    job.description = req.body.description || job.description;
    job.location = req.body.location || job.location;
    job.package = req.body.package || job.package;
    job.requiredSkills = skillsArray !== undefined ? skillsArray : job.requiredSkills;
    job.eligibilityCriteria = req.body.eligibilityCriteria || job.eligibilityCriteria;
    job.deadline = req.body.deadline || job.deadline;
    job.jobType = req.body.jobType || job.jobType;
    job.status = req.body.status || job.status;

    const updatedJob = await job.save();
    const populatedJob = await Job.findById(updatedJob._id).populate('company');
    res.json(populatedJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete job drive (Admin only)
// @route   DELETE /api/jobs/:id
// @access  Private/Admin
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    await job.deleteOne();
    res.json({ message: 'Job removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob
};
