import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import StatCard from '../components/StatCard';
import JobCard from '../components/JobCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { Briefcase, Send, Award, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useContext(AuthContext);

  const [stats, setStats] = useState({
    availableJobs: 0,
    appliedJobs: 0,
    shortlisted: 0,
    selected: 0
  });

  const [recentJobs, setRecentJobs] = useState([]);
  const [myApplicationJobIds, setMyApplicationJobIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const statsRes = await API.get('/admin/student-stats');
        setStats(statsRes.data);

        const jobsRes = await API.get('/jobs');
        setRecentJobs(jobsRes.data.slice(0, 4));

        const myAppsRes = await API.get('/applications/my-applications');
        const appliedSet = new Set(myAppsRes.data.map((app) => app.job?._id));
        setMyApplicationJobIds(appliedSet);

        setLoading(false);
      } catch (error) {
        console.error('Student dashboard fetch error:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <Loader fullScreen message="Loading student workspace..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* SaaS Dashboard Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-3">
            <Sparkles className="w-3 h-3 mr-1 text-indigo-400" />
            Placement Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Good morning, {user?.name || 'Student'} 👋
          </h1>
          <p className="mt-1 text-slate-300 text-xs sm:text-sm font-normal">
            Here's what's happening with your placement journey.
          </p>
        </div>
        <Link
          to="/opportunities"
          className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center shrink-0"
        >
          Browse Opportunities
          <ArrowRight className="w-4 h-4 ml-1.5" />
        </Link>
      </div>

      {/* Four Compact Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Available Jobs"
          count={stats.availableJobs}
          icon={Briefcase}
          color="indigo"
        />
        <StatCard
          title="Applied"
          count={stats.appliedJobs}
          icon={Send}
          color="blue"
        />
        <StatCard
          title="Shortlisted"
          count={stats.shortlisted}
          icon={Award}
          color="amber"
        />
        <StatCard
          title="Selected"
          count={stats.selected}
          icon={CheckCircle2}
          color="emerald"
        />
      </div>

      {/* Recommended Opportunities */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-black text-slate-900">Recommended Opportunities</h2>
            <p className="text-xs font-medium text-slate-500 mt-0.5">Top company recruitment drives matching your profile</p>
          </div>
          <Link
            to="/opportunities"
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center bg-indigo-50 px-3.5 py-2 rounded-xl transition-colors"
          >
            View All Drives
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        {recentJobs.length === 0 ? (
          <EmptyState
            title="No Active Placement Drives"
            message="Check back soon for new recruitment postings."
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recentJobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
                isApplied={myApplicationJobIds.has(job._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
