import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { GraduationCap, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin, isStudent } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* LEFT: Branding */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xs group-hover:bg-indigo-700 transition-colors">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-black tracking-tight text-slate-900">
                CAMPUS CONNECT
              </span>
              <span className="hidden sm:inline-flex items-center text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
                {isAdmin ? 'Admin Portal' : 'Placement Portal'}
              </span>
            </div>
          </Link>

          {/* CENTER & RIGHT: Desktop Navigation Links */}
          <div className="hidden md:flex md:items-center md:space-x-1">
            {!user ? (
              /* Public Visitor Navigation */
              <>
                <Link
                  to="/opportunities"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/opportunities')
                      ? 'text-indigo-600 bg-indigo-50/80 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Opportunities
                </Link>
                <a
                  href="#how-it-works"
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-indigo-600 hover:bg-slate-50 transition-colors"
                >
                  How It Works
                </a>
                <Link
                  to="/login"
                  className={`px-4 py-2 text-xs font-bold transition-colors ml-2 ${
                    isActive('/login')
                      ? 'text-indigo-600 font-extrabold'
                      : 'text-slate-700 hover:text-indigo-600'
                  }`}
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs transition-all hover:shadow-md ml-1"
                >
                  Student Register
                </Link>
              </>
            ) : isStudent ? (
              /* Logged-In Student Navigation */
              <>
                <Link
                  to="/dashboard"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/dashboard')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/opportunities"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/opportunities')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Opportunities
                </Link>
                <Link
                  to="/my-applications"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/my-applications')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  My Applications
                </Link>
                <Link
                  to="/profile"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/profile')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Profile
                </Link>

                {/* Right Side: Student Profile & Logout */}
                <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-slate-200/80">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-700 font-extrabold text-xs flex items-center justify-center">
                      {user.name ? user.name.charAt(0).toUpperCase() : 'S'}
                    </div>
                    <span className="text-xs font-bold text-slate-800 max-w-[120px] truncate">
                      {user.name}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    title="Log Out"
                    className="p-1.5 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              /* Admin Navigation */
              <>
                <Link
                  to="/admin"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/admin')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/companies"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/admin/companies')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Companies
                </Link>
                <Link
                  to="/admin/jobs"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/admin/jobs')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Jobs
                </Link>
                <Link
                  to="/admin/applications"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/admin/applications')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Applications
                </Link>
                <Link
                  to="/admin/students"
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                    isActive('/admin/students')
                      ? 'text-indigo-600 bg-indigo-50 font-extrabold'
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  Students
                </Link>

                {/* Right Side: Admin Profile & Logout */}
                <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-slate-200/80">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-extrabold text-xs flex items-center justify-center">
                      A
                    </div>
                    <span className="text-xs font-bold text-slate-800">
                      Placement Admin
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    title="Log Out"
                    className="p-1.5 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </div>

          {/* MOBILE: Hamburger Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE: Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200/80 bg-white px-4 pt-3 pb-5 space-y-2">
          {!user ? (
            <>
              <Link
                to="/opportunities"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Opportunities
              </Link>
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                How It Works
              </a>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Log In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold bg-indigo-600 text-white text-center shadow-xs"
              >
                Student Register
              </Link>
            </>
          ) : isStudent ? (
            <>
              <div className="flex items-center space-x-3 px-3.5 py-2.5 bg-slate-50 rounded-2xl mb-2">
                <div className="w-9 h-9 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'S'}
                </div>
                <div className="truncate">
                  <p className="text-xs font-bold text-slate-900 truncate">{user.name}</p>
                  <p className="text-[11px] text-slate-500">Student Account</p>
                </div>
              </div>

              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Dashboard
              </Link>
              <Link
                to="/opportunities"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Opportunities
              </Link>
              <Link
                to="/my-applications"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                My Applications
              </Link>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Profile
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-left block px-3.5 py-2.5 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center space-x-3 px-3.5 py-2.5 bg-slate-900 text-white rounded-2xl mb-2">
                <div className="w-9 h-9 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                  A
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Placement Admin</p>
                  <p className="text-[11px] text-slate-400">Admin Account</p>
                </div>
              </div>

              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Dashboard
              </Link>
              <Link
                to="/admin/companies"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Companies
              </Link>
              <Link
                to="/admin/jobs"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Jobs
              </Link>
              <Link
                to="/admin/applications"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Applications
              </Link>
              <Link
                to="/admin/students"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Students
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-left block px-3.5 py-2.5 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50"
              >
                Log Out
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
