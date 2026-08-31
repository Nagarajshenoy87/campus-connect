import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Modal from '../components/Modal';
import { User, Mail, Phone, GraduationCap, Code, FileText, Edit2, ExternalLink, CheckCircle2, Award } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    college: user?.college || '',
    branch: user?.branch || '',
    graduationYear: user?.graduationYear || '',
    cgpa: user?.cgpa || '',
    skills: user?.skills ? user.skills.join(', ') : '',
    resume: user?.resume || ''
  });

  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMessage('');

    const skillsArray = typeof formData.skills === 'string'
      ? formData.skills.split(',').map((s) => s.trim()).filter((s) => s.length > 0)
      : formData.skills;

    const result = await updateProfile({
      ...formData,
      skills: skillsArray
    });

    setSaving(false);
    if (result.success) {
      setSuccessMessage('Profile updated successfully!');
      setIsEditModalOpen(false);
      setTimeout(() => setSuccessMessage(''), 4000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Student Profile</h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Manage your academic profile, skill tags, and resume link.</p>
        </div>
        <button
          onClick={() => {
            setFormData({
              name: user?.name || '',
              phone: user?.phone || '',
              college: user?.college || '',
              branch: user?.branch || '',
              graduationYear: user?.graduationYear || '',
              cgpa: user?.cgpa || '',
              skills: user?.skills ? user.skills.join(', ') : '',
              resume: user?.resume || ''
            });
            setIsEditModalOpen(true);
          }}
          className="inline-flex items-center px-5 py-2.5 rounded-2xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white text-xs shadow-xs transition-all"
        >
          <Edit2 className="w-4 h-4 mr-2" />
          Edit Profile
        </button>
      </div>

      {successMessage && (
        <div className="bg-emerald-50 text-emerald-800 p-4 rounded-2xl text-xs font-bold flex items-center border border-emerald-200">
          <CheckCircle2 className="w-5 h-5 mr-2 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Top Banner Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white font-black text-3xl flex items-center justify-center shadow-xs shrink-0">
          {user?.name ? user.name.charAt(0).toUpperCase() : 'S'}
        </div>
        <div className="text-center sm:text-left space-y-1">
          <h2 className="text-2xl font-black text-slate-900">{user?.name}</h2>
          <p className="text-xs font-semibold text-slate-500">{user?.email}</p>
          <div className="flex flex-wrap gap-2 pt-2 justify-center sm:justify-start text-xs font-bold">
            <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-xl border border-indigo-100/80">
              {user?.college || 'National Institute of Technology'}
            </span>
            <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-xl">
              {user?.branch || 'Computer Science'} • {user?.graduationYear || '2026'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
            <User className="w-4 h-4 text-indigo-600 mr-2" />
            Personal Information
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <p className="text-slate-400 font-medium">Full Name</p>
              <p className="text-slate-900 font-bold text-sm">{user?.name}</p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Email Address</p>
              <p className="text-slate-900 font-bold text-sm">{user?.email}</p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Phone Number</p>
              <p className="text-slate-900 font-bold text-sm">{user?.phone || 'Not specified'}</p>
            </div>
          </div>
        </div>

        {/* Academic Details */}
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
            <GraduationCap className="w-4 h-4 text-indigo-600 mr-2" />
            Academic Credentials
          </h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-slate-400 font-medium">College</p>
              <p className="text-slate-900 font-bold text-xs truncate">{user?.college || 'N/A'}</p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Branch</p>
              <p className="text-slate-900 font-bold text-xs truncate">{user?.branch || 'N/A'}</p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Graduation Year</p>
              <p className="text-slate-900 font-bold text-xs">{user?.graduationYear || '2026'}</p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">CGPA Score</p>
              <p className="text-indigo-600 font-black text-sm">{user?.cgpa || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Chips */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
          <Code className="w-4 h-4 text-indigo-600 mr-2" />
          Technical Skills
        </h3>
        {user?.skills && user.skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {user.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50/80 text-indigo-700 border border-indigo-100/60"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-400 italic">No skills listed. Click 'Edit Profile' to add technical skills.</p>
        )}
      </div>

      {/* Resume Document Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center">
          <FileText className="w-4 h-4 text-indigo-600 mr-2" />
          Resume Document Link
        </h3>
        {user?.resume ? (
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center space-x-3">
              <FileText className="w-6 h-6 text-indigo-600" />
              <div>
                <p className="text-xs font-bold text-slate-900">Student Resume Document</p>
                <p className="text-[11px] text-slate-400 truncate max-w-xs">{user.resume}</p>
              </div>
            </div>
            <a
              href={user.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center px-3.5 py-1.5 bg-indigo-50 text-indigo-600 font-bold rounded-xl text-xs hover:bg-indigo-100"
            >
              View Document
              <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        ) : (
          <p className="text-xs text-slate-400 italic">No resume link provided. Click 'Edit Profile' to upload your Google Drive resume URL.</p>
        )}
      </div>

      {/* Modal Edit Profile */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Profile Information"
      >
        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-medium">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">CGPA</label>
              <input
                type="text"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 mb-1">College</label>
              <input
                type="text"
                name="college"
                value={formData.college}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Branch</label>
              <input
                type="text"
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Graduation Year</label>
            <input
              type="text"
              name="graduationYear"
              value={formData.graduationYear}
              onChange={handleChange}
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Skills (comma separated)</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="React.js, Node.js, MongoDB, JavaScript"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Resume Google Drive / Portfolio Link</label>
            <input
              type="url"
              name="resume"
              value={formData.resume}
              onChange={handleChange}
              placeholder="https://drive.google.com/..."
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={() => setIsEditModalOpen(false)}
              className="flex-1 py-2.5 rounded-2xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-2.5 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-xs disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;
