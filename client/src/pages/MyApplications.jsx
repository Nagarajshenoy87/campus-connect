import React, { useState, useEffect } from 'react';
import API from '../services/api';
import ApplicationCard from '../components/ApplicationCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { Send, CheckCircle2, Award, XCircle, Layers } from 'lucide-react';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [filteredStatus, setFilteredStatus] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyApplications = async () => {
      try {
        setLoading(true);
        const { data } = await API.get('/applications/my-applications');
        setApplications(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching applications:', error);
        setLoading(false);
      }
    };

    fetchMyApplications();
  }, []);

  const displayedApplications = filteredStatus === 'All'
    ? applications
    : applications.filter((app) => app.status === filteredStatus);

  const getStatusCount = (statusName) => {
    if (statusName === 'All') return applications.length;
    return applications.filter((app) => app.status === statusName).length;
  };

  if (loading) {
    return <Loader message="Loading your placement applications..." />;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Your Applications</h1>
        <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
          Follow your application status from Applied to Shortlisted and Selected.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200/80 pb-3">
        {[
          { label: 'All Applications', value: 'All', icon: Layers },
          { label: 'Applied', value: 'Applied', icon: Send },
          { label: 'Shortlisted', value: 'Shortlisted', icon: Award },
          { label: 'Selected', value: 'Selected', icon: CheckCircle2 },
          { label: 'Rejected', value: 'Rejected', icon: XCircle }
        ].map((tab) => {
          const Icon = tab.icon;
          const count = getStatusCount(tab.value);
          const isSelected = filteredStatus === tab.value;

          return (
            <button
              key={tab.value}
              onClick={() => setFilteredStatus(tab.value)}
              className={`flex items-center px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 mr-1.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
              {tab.label}
              <span
                className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] ${
                  isSelected ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Application Cards List */}
      {displayedApplications.length === 0 ? (
        <EmptyState
          title={`No ${filteredStatus === 'All' ? '' : filteredStatus} Applications`}
          message="You have no applications matching this status filter."
        />
      ) : (
        <div className="space-y-6">
          {displayedApplications.map((app) => (
            <ApplicationCard key={app._id} application={app} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;
