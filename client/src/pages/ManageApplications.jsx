import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Loader from '../components/Loader';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import { getStatusBadge } from '../components/ApplicationCard';
import { Edit2, ExternalLink, Filter, Building2, User } from 'lucide-react';

const ManageApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All');

  const [selectedApp, setSelectedApp] = useState(null);
  const [newStatus, setNewStatus] = useState('Applied');
  const [updating, setUpdating] = useState(false);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/applications');
      setApplications(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching all applications:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleUpdateStatus = async () => {
    if (!selectedApp) return;
    try {
      setUpdating(true);
      await API.put(`/applications/${selectedApp._id}/status`, { status: newStatus });
      setUpdating(false);
      setSelectedApp(null);
      fetchApplications();
    } catch (error) {
      console.error('Error updating status:', error);
      setUpdating(false);
    }
  };

  const filteredApplications = selectedStatusFilter === 'All'
    ? applications
    : applications.filter((app) => app.status === selectedStatusFilter);

  if (loading) {
    return <Loader message="Loading application submissions..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Review Applications</h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Manage student applications and update interview statuses.</p>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <Filter className="w-4 h-4 text-indigo-600" />
          <span className="font-bold text-slate-700">Filter Status:</span>
          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="bg-white border border-slate-200/90 rounded-2xl px-3 py-1.5 text-xs text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="All">All Applications ({applications.length})</option>
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      {filteredApplications.length === 0 ? (
        <EmptyState
          title="No Applications Found"
          message="No student applications match the selected status filter."
        />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead className="bg-slate-50/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-6">Student Info</th>
                  <th className="py-3.5 px-6">Academic CGPA</th>
                  <th className="py-3.5 px-6">Job Drive & Company</th>
                  <th className="py-3.5 px-6">Current Status</th>
                  <th className="py-3.5 px-6">Resume</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredApplications.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs shrink-0">
                          {app.student?.name ? app.student.name.charAt(0).toUpperCase() : 'S'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{app.student?.name || 'Student'}</p>
                          <p className="text-[11px] text-slate-400 font-normal">{app.student?.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-extrabold text-indigo-600">{app.student?.cgpa || 'N/A'} CGPA</p>
                      <p className="text-[11px] text-slate-500 font-medium">{app.student?.branch || 'CSE'}</p>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-bold text-slate-900">{app.job?.title || 'Job Drive'}</p>
                      <p className="text-[11px] text-slate-500 font-medium flex items-center mt-0.5">
                        <Building2 className="w-3 h-3 mr-1 text-slate-400" />
                        {app.job?.company?.name || 'Company'}
                      </p>
                    </td>
                    <td className="py-4 px-6">
                      {getStatusBadge(app.status)}
                    </td>
                    <td className="py-4 px-6">
                      {app.student?.resume ? (
                        <a
                          href={app.student.resume}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center text-xs font-bold text-indigo-600 hover:text-indigo-800"
                        >
                          Resume Link
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      ) : (
                        <span className="text-slate-400 italic">No link</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => {
                          setSelectedApp(app);
                          setNewStatus(app.status);
                        }}
                        className="inline-flex items-center text-xs font-bold px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5 mr-1" />
                        Update Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Update Status Modal */}
      <Modal
        isOpen={!!selectedApp}
        onClose={() => setSelectedApp(null)}
        title="Update Application Status"
      >
        <div className="space-y-4 text-xs font-medium">
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
            <p className="text-slate-500">Student: <strong className="text-slate-900">{selectedApp?.student?.name}</strong> ({selectedApp?.student?.branch})</p>
            <p className="text-slate-500">Job Drive: <strong className="text-slate-900">{selectedApp?.job?.title}</strong> ({selectedApp?.job?.company?.name})</p>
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
              {updating ? 'Updating...' : 'Save New Status'}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ManageApplications;
