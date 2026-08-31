import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, DollarSign, Calendar, ChevronRight, CheckCircle2, Clock, XCircle, Award } from 'lucide-react';

export const getStatusBadge = (status) => {
  switch (status) {
    case 'Shortlisted':
      return (
        <span className="px-3 py-1 text-xs font-bold rounded-full bg-amber-100/80 text-amber-800 border border-amber-200 inline-flex items-center">
          <Award className="w-3.5 h-3.5 mr-1 text-amber-600" />
          Shortlisted
        </span>
      );
    case 'Selected':
      return (
        <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-200 inline-flex items-center">
          <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-600" />
          Selected 🎉
        </span>
      );
    case 'Rejected':
      return (
        <span className="px-3 py-1 text-xs font-bold rounded-full bg-rose-100/80 text-rose-800 border border-rose-200 inline-flex items-center">
          <XCircle className="w-3.5 h-3.5 mr-1 text-rose-600" />
          Rejected
        </span>
      );
    case 'Applied':
    default:
      return (
        <span className="px-3 py-1 text-xs font-bold rounded-full bg-indigo-100/80 text-indigo-800 border border-indigo-200 inline-flex items-center">
          <Clock className="w-3.5 h-3.5 mr-1 text-indigo-600" />
          Applied
        </span>
      );
  }
};

const ApplicationCard = ({ application }) => {
  const { job, status, appliedAt } = application;
  const company = job?.company;
  const companyName = company?.name || 'Partner Company';

  const formattedDate = appliedAt ? new Date(appliedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }) : 'N/A';

  // 3-Step Visual Progression Indicator Logic
  const getStepState = (stepName) => {
    if (status === 'Rejected') return 'rejected';

    if (status === 'Applied') {
      return stepName === 'Applied' ? 'active' : 'upcoming';
    }
    if (status === 'Shortlisted') {
      if (stepName === 'Applied') return 'completed';
      if (stepName === 'Shortlisted') return 'active';
      return 'upcoming';
    }
    if (status === 'Selected') {
      return 'completed';
    }
    return 'upcoming';
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs hover:shadow-md transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Company & Role Details */}
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-black text-lg shrink-0">
            {companyName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg">{job?.title || 'Placement Drive'}</h3>
            <p className="text-xs font-semibold text-slate-500 flex items-center mt-0.5">
              <Building2 className="w-3.5 h-3.5 mr-1 text-slate-400" />
              {companyName}
            </p>

            <div className="flex flex-wrap gap-4 mt-2 text-xs text-slate-600 font-medium">
              {job?.location && (
                <span className="flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-indigo-500" />
                  {job.location}
                </span>
              )}
              {job?.package && (
                <span className="flex items-center font-bold text-slate-900">
                  <DollarSign className="w-3.5 h-3.5 mr-0.5 text-emerald-500" />
                  {job.package}
                </span>
              )}
              <span className="flex items-center text-slate-400">
                <Calendar className="w-3.5 h-3.5 mr-1" />
                Submitted on {formattedDate}
              </span>
            </div>
          </div>
        </div>

        {/* Status Badge & Link */}
        <div className="flex items-center justify-between lg:flex-col lg:items-end gap-2">
          <div>{getStatusBadge(status)}</div>
          {job?._id && (
            <Link
              to={`/jobs/${job._id}`}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center bg-indigo-50 px-3 py-1.5 rounded-xl"
            >
              View Drive
              <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
            </Link>
          )}
        </div>
      </div>

      {/* 3-Step Visual Progression Timeline Bar */}
      <div className="mt-6 pt-5 border-t border-slate-100">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">Recruitment Progression</p>
        
        {status === 'Rejected' ? (
          <div className="bg-rose-50 border border-rose-100 p-3 rounded-2xl text-xs text-rose-800 font-semibold flex items-center">
            <XCircle className="w-4 h-4 mr-2 text-rose-600 shrink-0" />
            Application marked as Rejected for this placement drive.
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2 relative">
            {['Applied', 'Shortlisted', 'Selected'].map((step, idx) => {
              const state = getStepState(step);
              return (
                <div key={step} className="flex flex-col items-center text-center">
                  <div
                    className={`w-full py-2 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                      state === 'completed'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : state === 'active'
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    {state === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                    <span>{idx + 1}. {step}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationCard;
