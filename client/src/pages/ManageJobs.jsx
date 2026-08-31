import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Loader from '../components/Loader';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import { Plus, Edit2, Trash2, Building2, MapPin, DollarSign, Calendar } from 'lucide-react';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    company: '',
    title: '',
    description: '',
    location: '',
    package: '',
    requiredSkills: '',
    eligibilityCriteria: '',
    deadline: '',
    jobType: 'Full-time'
  });
  const [saving, setSaving] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const jobsRes = await API.get('/jobs');
      const companiesRes = await API.get('/companies');
      setJobs(jobsRes.data);
      setCompanies(companiesRes.data);
      if (companiesRes.data.length > 0 && !formData.company) {
        setFormData((prev) => ({ ...prev, company: companiesRes.data[0]._id }));
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading jobs:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setEditingJob(null);
    setFormData({
      company: companies.length > 0 ? companies[0]._id : '',
      title: '',
      description: '',
      location: '',
      package: '',
      requiredSkills: '',
      eligibilityCriteria: 'Minimum 6.5 CGPA, CSE/IT',
      deadline: '',
      jobType: 'Full-time'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (job) => {
    setEditingJob(job);
    setFormData({
      company: job.company?._id || job.company || '',
      title: job.title || '',
      description: job.description || '',
      location: job.location || '',
      package: job.package || '',
      requiredSkills: job.requiredSkills ? job.requiredSkills.join(', ') : '',
      eligibilityCriteria: job.eligibilityCriteria || '',
      deadline: job.deadline || '',
      jobType: job.jobType || 'Full-time'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (editingJob) {
        await API.put(`/jobs/${editingJob._id}`, formData);
      } else {
        await API.post('/jobs', formData);
      }
      setSaving(false);
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Save job error:', error);
      setSaving(false);
    }
  };

  const handleDelete = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this placement drive posting?')) {
      try {
        await API.delete(`/jobs/${jobId}`);
        fetchData();
      } catch (error) {
        console.error('Delete job error:', error);
      }
    }
  };

  if (loading) {
    return <Loader message="Loading job drives management panel..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Manage Job Drives</h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Post and update campus placement opportunities.</p>
        </div>
        <button
          onClick={openAddModal}
          disabled={companies.length === 0}
          className="inline-flex items-center px-5 py-2.5 rounded-2xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white text-xs shadow-xs transition-all disabled:opacity-50"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Post New Drive
        </button>
      </div>

      {companies.length === 0 && (
        <div className="bg-amber-50 text-amber-800 p-4 rounded-2xl text-xs font-bold border border-amber-200">
          ⚠️ Please add at least one Company under 'Manage Companies' before posting a drive.
        </div>
      )}

      {jobs.length === 0 ? (
        <EmptyState
          title="No Placement Drives Posted"
          message="Click 'Post New Drive' to list job opportunities."
        />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead className="bg-slate-50/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-6">Job Title & Company</th>
                  <th className="py-3.5 px-6">Location</th>
                  <th className="py-3.5 px-6">Package</th>
                  <th className="py-3.5 px-6">Deadline</th>
                  <th className="py-3.5 px-6">Type</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map((job) => (
                  <tr key={job._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <p className="font-bold text-slate-900">{job.title}</p>
                      <p className="text-[11px] text-slate-500 font-semibold flex items-center mt-0.5">
                        <Building2 className="w-3 h-3 mr-1 text-slate-400" />
                        {job.company?.name || 'Company'}
                      </p>
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {job.location}
                    </td>
                    <td className="py-4 px-6 font-extrabold text-emerald-600">
                      {job.package}
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      {job.deadline}
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-indigo-50 text-indigo-700">
                        {job.jobType}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-1">
                      <button
                        onClick={() => openEditModal(job)}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(job._id)}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingJob ? 'Edit Placement Drive' : 'Post New Placement Drive'}
      >
        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs font-medium">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Company *</label>
            <select
              required
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            >
              {companies.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name} ({c.location})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Job Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Full Stack Developer"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Location *</label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Bangalore, India"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Package *</label>
              <input
                type="text"
                required
                value={formData.package}
                onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                placeholder="12 LPA"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Deadline *</label>
              <input
                type="date"
                required
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Job Type</label>
              <select
                value={formData.jobType}
                onChange={(e) => setFormData({ ...formData, jobType: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
              >
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Required Skills (comma separated)</label>
            <input
              type="text"
              value={formData.requiredSkills}
              onChange={(e) => setFormData({ ...formData, requiredSkills: e.target.value })}
              placeholder="React.js, Node.js, Express, MongoDB"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Eligibility Criteria</label>
            <input
              type="text"
              value={formData.eligibilityCriteria}
              onChange={(e) => setFormData({ ...formData, eligibilityCriteria: e.target.value })}
              placeholder="Min 6.5 CGPA, B.Tech 2026 Batch"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Job Description *</label>
            <textarea
              rows="3"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter detailed role requirements and responsibilities..."
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 py-2.5 rounded-2xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-2.5 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-xs disabled:opacity-50"
            >
              {saving ? 'Saving...' : editingJob ? 'Update Drive' : 'Post Drive'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageJobs;
