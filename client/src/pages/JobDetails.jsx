import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import Loader from '../components/Loader';
import {
  Building2,
  MapPin,
  DollarSign,
  Calendar,
  Globe,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Briefcase,
  ShieldCheck,
  Send,
  Code
} from 'lucide-react';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isStudent } = useContext(AuthContext);

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isApplied, setIsApplied] = useState(false);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        setLoading(true);
        const { data } = await API.get(`/jobs/${id}`);
        setJob(data);

        if (user && isStudent) {
          const myAppsRes = await API.get('/applications/my-applications');
          const applied = myAppsRes.data.some((app) => app.job?._id === id);
          setIsApplied(applied);
        }

        setLoading(false);
      } catch (error) {
        console.error('Error fetching job details:', error);
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id, user, isStudent]);

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!isStudent) {
      setMessage({ type: 'error', text: 'Admin accounts cannot submit student job applications.' });
      return;
    }

    try {
      setApplying(true);
      setMessage({ type: '', text: '' });

      await API.post('/applications', { jobId: id });

      setIsApplied(true);
      setApplying(false);
      setMessage({
        type: 'success',
        text: '🎉 Application submitted successfully! You can track your progress under My Applications.'
      });
    } catch (error) {
      setApplying(false);
      setMessage({
        type: 'error',
        text: error.response?.data?.message || 'Failed to submit application'
      });
    }
  };

  if (loading) {
    return <Loader fullScreen message="Loading drive specifications..." />;
  }

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-xl font-bold text-slate-800">Job drive not found</h2>
        <p className="text-slate-500 text-sm mt-1">This placement opportunity may have expired or been removed.</p>
        <Link
          to="/opportunities"
          className="inline-flex items-center mt-4 px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Opportunities
        </Link>
      </div>
    );
  }

  const company = job.company;
  const companyName = company?.name || 'Partner Company';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Back Button */}
      <Link
        to="/opportunities"
        className="inline-flex items-center text-xs font-bold text-slate-600 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1.5" />
        Back to Opportunities
      </Link>

      {/* Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            {company?.logo ? (
              <img
                src={company.logo}
                alt={companyName}
                className="w-16 h-16 rounded-2xl object-cover border border-slate-100 shadow-xs shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-black text-2xl shrink-0">
                {companyName.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <span className="inline-block text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-md mb-1.5">
                {job.jobType || 'Full-time'}
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">{job.title}</h1>
              <p className="text-sm font-semibold text-slate-500 mt-1 flex items-center">
                <Building2 className="w-4 h-4 mr-1.5 text-slate-400" />
                {companyName} • <MapPin className="w-3.5 h-3.5 mx-1 text-slate-400" /> {job.location}
              </p>
            </div>
          </div>
        </div>

        {message.text && (
          <div
            className={`mt-6 p-4 rounded-2xl text-xs font-semibold flex items-center ${
              message.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 mr-2 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="w-5 h-5 mr-2 shrink-0 text-rose-600" />
            )}
            <span>{message.text}</span>
          </div>
        )}
      </div>

      {/* Main Grid: Content vs Sticky Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Role Overview & Details */}
        <div className="lg:col-span-8 space-y-6">
          {/* About the Role */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center">
              <Briefcase className="w-4.5 h-4.5 text-indigo-600 mr-2" />
              About the Role
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line font-normal">{job.description}</p>
          </div>

          {/* Required Skills */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center">
              <Code className="w-4.5 h-4.5 text-indigo-600 mr-2" />
              Required Skills
            </h2>
            <div className="flex flex-wrap gap-2 pt-1">
              {job.requiredSkills && job.requiredSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50/80 text-indigo-700 border border-indigo-100/60"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Eligibility */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center">
              <ShieldCheck className="w-4.5 h-4.5 text-emerald-600 mr-2" />
              Eligibility Criteria
            </h2>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-xs font-semibold text-slate-700">
              {job.eligibilityCriteria || 'Minimum CGPA 6.0 without active backlogs'}
            </div>
          </div>

          {/* About Company */}
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-3">
            <h2 className="text-base font-bold text-slate-900">About {companyName}</h2>
            {company?.description && (
              <p className="text-slate-600 text-xs leading-relaxed">{company.description}</p>
            )}
            {company?.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center text-xs font-bold text-indigo-600 hover:text-indigo-800 pt-2"
              >
                <Globe className="w-3.5 h-3.5 mr-1.5" />
                Visit Official Website
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Sticky Application Card */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-5 sticky top-24">
            <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100">
              Opportunity Summary
            </h2>

            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Package / Salary</span>
                <span className="font-extrabold text-slate-900 text-sm flex items-center">
                  <DollarSign className="w-4 h-4 text-emerald-500 mr-0.5" />
                  {job.package}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Location</span>
                <span className="font-bold text-slate-800 flex items-center">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500 mr-1" />
                  {job.location}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400 font-medium">Deadline</span>
                <span className="font-bold text-slate-800 flex items-center">
                  <Calendar className="w-3.5 h-3.5 text-amber-500 mr-1" />
                  {job.deadline}
                </span>
              </div>
            </div>

            <div className="pt-2">
              {isApplied ? (
                <button
                  disabled
                  className="w-full py-3.5 px-4 rounded-2xl font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default flex items-center justify-center text-xs"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-600" />
                  Application Submitted ✓
                </button>
              ) : (
                <button
                  onClick={handleApply}
                  disabled={applying}
                  className="w-full py-3.5 px-4 rounded-2xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-all flex items-center justify-center text-xs disabled:opacity-50"
                >
                  {applying ? (
                    <span>Submitting...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Apply Now
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default JobDetails;
