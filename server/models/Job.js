const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: [true, 'Company is required']
    },
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Job description is required']
    },
    location: {
      type: String,
      required: [true, 'Job location is required']
    },
    package: {
      type: String,
      required: [true, 'Package / Salary is required']
    },
    requiredSkills: {
      type: [String],
      required: [true, 'Required skills are required']
    },
    eligibilityCriteria: {
      type: String,
      default: 'Min CGPA 6.0 / Bachelor degree in Engineering or CS'
    },
    deadline: {
      type: String,
      required: [true, 'Application deadline is required']
    },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
      default: 'Full-time'
    },
    status: {
      type: String,
      enum: ['Active', 'Closed'],
      default: 'Active'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Job', jobSchema);
