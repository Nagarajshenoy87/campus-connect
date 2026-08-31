import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  LayoutDashboard,
  Briefcase,
  Building2,
  FileCheck,
  Users,
  User,
  Send
} from 'lucide-react';

const Sidebar = () => {
  const { user, isAdmin, isStudent } = useContext(AuthContext);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  if (!user) return null;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] p-4 space-y-6 hidden md:block shrink-0">
      <div className="space-y-1">
        <p className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
          {isAdmin ? 'Admin Portal' : 'Student Workspace'}
        </p>

        {isStudent && (
          <>
            <Link
              to="/dashboard"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/dashboard')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 mr-2.5" />
              Dashboard
            </Link>
            <Link
              to="/opportunities"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/opportunities')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Briefcase className="w-4 h-4 mr-2.5" />
              Job Opportunities
            </Link>
            <Link
              to="/my-applications"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/my-applications')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Send className="w-4 h-4 mr-2.5" />
              My Applications
            </Link>
            <Link
              to="/profile"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/profile')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <User className="w-4 h-4 mr-2.5" />
              My Profile
            </Link>
          </>
        )}

        {isAdmin && (
          <>
            <Link
              to="/admin"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/admin')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 mr-2.5" />
              Overview
            </Link>
            <Link
              to="/admin/jobs"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/admin/jobs')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Briefcase className="w-4 h-4 mr-2.5" />
              Manage Jobs
            </Link>
            <Link
              to="/admin/companies"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/admin/companies')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Building2 className="w-4 h-4 mr-2.5" />
              Manage Companies
            </Link>
            <Link
              to="/admin/applications"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/admin/applications')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FileCheck className="w-4 h-4 mr-2.5" />
              Review Applications
            </Link>
            <Link
              to="/admin/students"
              className={`flex items-center px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                isActive('/admin/students')
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Users className="w-4 h-4 mr-2.5" />
              Students Directory
            </Link>
          </>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
