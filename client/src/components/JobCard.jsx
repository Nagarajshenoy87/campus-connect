import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Calendar, Building2, ArrowRight } from 'lucide-react';

const JobCard = ({ job, isApplied = false }) => {
  const { _id, title, company, location, package: salaryPackage, requiredSkills, deadline, jobType } = job;

  const companyName = company?.name || 'Partner Company';
  const companyLogo = company?.logo;
  const companyInitial = companyName.charAt(0).toUpperCase();

  return (
    <div className="group relative bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs hover:shadow-md hover:border-indigo-200/90 transition-all flex flex-col justify-between">
      <div>
        {/* Header Badge & Initial */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3.5">
            {companyLogo ? (
              <img
                src={companyLogo}
                alt={companyName}
                className="w-12 h-12 rounded-2xl object-cover border border-slate-100 shadow-xs"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '';
                }}
              />
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100/80 flex items-center justify-center text-indigo-700 font-black text-lg shadow-xs">
                {companyInitial}
              </div>
            )}
            <div>
              <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors leading-snug">
                {title}
              </h3>
              <p className="text-xs font-semibold text-slate-500 flex items-center mt-0.5">
                <Building2 className="w-3.5 h-3.5 mr-1 text-slate-400" />
                {companyName}
              </p>
            </div>
          </div>

          <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-slate-100 text-slate-700 border border-slate-200/60">
            {jobType || 'Full-time'}
          </span>
        </div>

        {/* Location & Package Highlights */}
        <div className="grid grid-cols-2 gap-2 my-4 p-3 bg-slate-50/80 rounded-2xl border border-slate-100 text-xs">
          <div className="flex items-center text-slate-600">
            <MapPin className="w-3.5 h-3.5 text-indigo-500 mr-1.5 shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          <div className="flex items-center text-slate-600">
            <DollarSign className="w-3.5 h-3.5 text-emerald-500 mr-1 shrink-0" />
            <span className="font-extrabold text-slate-900 truncate">{salaryPackage}</span>
          </div>
        </div>

        {/* Required Skills Badges */}
        {requiredSkills && requiredSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {requiredSkills.slice(0, 3).map((skill, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-indigo-50/80 text-indigo-700 border border-indigo-100/60"
              >
                {skill}
              </span>
            ))}
            {requiredSkills.length > 3 && (
              <span className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-600">
                +{requiredSkills.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer & Primary Action */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center text-[11px] text-slate-400 font-medium">
          <Calendar className="w-3.5 h-3.5 mr-1 text-slate-400" />
          <span>Deadline: <strong className="text-slate-700 font-semibold">{deadline}</strong></span>
        </div>

        {isApplied ? (
          <span className="inline-flex items-center text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
            ✓ Applied
          </span>
        ) : (
          <Link
            to={`/jobs/${_id}`}
            className="inline-flex items-center text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3.5 py-2 rounded-xl transition-all"
          >
            View Opportunity
            <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        )}
      </div>
    </div>
  );
};

export default JobCard;
