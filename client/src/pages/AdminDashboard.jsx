import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import Modal from '../components/Modal';
import { getStatusBadge } from '../components/ApplicationCard';
import { Users, Building2, Briefcase, FileCheck, ArrowRight, Edit2, Plus } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalCompanies: 0,
    activeJobs: 0,
    totalApplications: 0
  });

  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Status update modal state
  const [selectedApp, setSelectedApp] = useState(null);
  const [newStatus, setNewStatus] = useState('Applied');
  const [updating, setUpdating] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const statsRes = await API.get('/admin/stats');
      setStats(statsRes.data);

      const appsRes = await API.get('/applications');
      setRecentApplications(appsRes.data.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error('Admin dashboard fetch error:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateStatus = async () => {
    if (!selectedApp) return;
    try {
      setUpdating(true);
      await API.put(`/applications/${selectedApp._id}/status`, { status: newStatus });
      setUpdating(false);
      setSelectedApp(null);
      fetchData();
    } catch (error) {
      console.error('Failed to update status:', error);
      setUpdating(false);
    }
  };

  if (loading) {
    return <Loader fullScreen message="Loading admin metrics..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Manage your campus recruitment activities.</p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/jobs"
            className="px-4 py-2.5 text-xs font-bold rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs transition-all flex items-center"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Post Drive
          </Link>
          <Link
            to="/admin/companies"
            className="px-4 py-2.5 text-xs font-bold rounded-2xl bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-50 transition-all"
          >
            Add Company
          </Link>
        </div>
      </div>

      {/* Four Simple Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Students"
          count={stats.totalStudents}
          icon={Users}
          color="indigo"
        />
        <StatCard
          title="Companies"
          count={stats.totalCompanies}
          icon={Building2}
          color="blue"
        />
        <StatCard
          title="Active Jobs"
          count={stats.activeJobs}
          icon={Briefcase}
          color="purple"
        />
        <StatCard
          title="Applications"
          count={stats.totalApplications}
          icon={FileCheck}
          color="emerald"
        />
      </div>

      {/* Recent Applications Table */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Applications</h2>
            <p className="text-xs text-slate-500 font-medium">Student submissions awaiting review</p>
          </div>
          <Link
            to="/admin/applications"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center bg-indigo-50 px-3.5 py-1.5 rounded-xl"
          >
            View All Applications
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-medium">
            <thead className="bg-slate-50/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-100">
              <tr>
                <th className="py-3.5 px-6">Student</th>
                <th className="py-3.5 px-6">Company</th>
                <th className="py-3.5 px-6">Role</th>
                <th className="py-3.5 px-6">Date</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentApplications.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-400 italic">
                    No applications submitted yet.
                  </td>
                </tr>
              ) : (
                recentApplications.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">
                      <div>
                        <p>{app.student?.name || 'Student'}</p>
                        <p className="text-[11px] text-slate-400 font-normal">{app.student?.branch}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 font-semibold">
                      {app.job?.company?.name || 'Company'}
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-900">
                      {app.job?.title || 'Job Drive'}
                    </td>
                    <td className="py-4 px-6 text-slate-400 font-medium">
                      {app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="py-4 px-6">
                      {getStatusBadge(app.status)}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => {
                          setSelectedApp(app);
                          setNewStatus(app.status);
                        }}
                        className="inline-flex items-center text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-700 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5 mr-1" />
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={!!selectedApp}
        onClose={() => setSelectedApp(null)}
        title="Update Application Status"
      >
        <div className="space-y-4 text-xs font-medium">
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
            <p className="text-slate-500">Student: <strong className="text-slate-900">{selectedApp?.student?.name}</strong></p>
            <p className="text-slate-500">Job: <strong className="text-slate-900">{selectedApp?.job?.title}</strong> ({selectedApp?.job?.company?.name})</p>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-2">Select Status</label>
            <div className="grid grid-cols-2 gap-2">
              {['Applied', 'Shortlisted', 'Rejected', 'Selected'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setNewStatus(status)}
                  className={`py-2.5 px-3 rounded-2xl text-xs font-bold border transition-all text-center ${
                    newStatus === status
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 flex gap-3">
            <button
              onClick={() => setSelectedApp(null)}
              className="flex-1 py-2.5 rounded-2xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdateStatus}
              disabled={updating}
              className="flex-1 py-2.5 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-xs disabled:opacity-50"
            >
              {updating ? 'Saving...' : 'Save Status'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
