import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { GraduationCap, LogIn, Lock, Mail, AlertCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Login = () => {
  const { login, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage('Please fill in both email and password.');
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      if (result.data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      setErrorMessage(result.message);
    }
  };

  const fillDemoStudent = () => {
    setEmail('student@example.com');
    setPassword('student123');
  };

  const fillDemoAdmin = () => {
    setEmail('admin@campusconnect.com');
    setPassword('admin123');
  };

  return (
    <div className="min-h-[90vh] grid grid-cols-1 lg:grid-cols-12 bg-slate-50">
      {/* Left Column: Branding Split-Screen Panel (Desktop) */}
      <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-12 text-white flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
              <GraduationCap className="w-6 h-6" />
            </div>
            <span className="text-xl font-black tracking-tight text-white">CAMPUS CONNECT</span>
          </div>

          <div className="max-w-md space-y-4 pt-12">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Campus Placement Portal
            </span>
            <h2 className="text-3xl font-black leading-tight text-white">
              Connect directly with top corporate recruiters.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              Sign in to manage your placement applications, track interview shortlists, and keep your student credentials updated.
            </p>
          </div>
        </div>

        <div className="relative z-10 space-y-3 border-t border-slate-800 pt-6">
          <div className="flex items-center space-x-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Verified enterprise placement drives</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Real-time status tracking timeline</span>
          </div>
        </div>
      </div>

      {/* Right Column: Minimal Login Form */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-md w-full space-y-6 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200/90 shadow-sm">
          {/* Header */}
          <div className="text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-4 lg:hidden mx-auto sm:mx-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-black text-slate-900">Welcome Back</h2>
            <p className="text-xs font-medium text-slate-500 mt-1">Sign in to your Campus Connect account</p>
          </div>

          {/* Quick Demo Credentials */}
          <div className="bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200/80 text-xs">
            <p className="font-bold text-slate-800 mb-2">Quick Demo Access:</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={fillDemoStudent}
                className="flex-1 bg-white border border-slate-300 py-1.5 px-2 rounded-xl font-bold hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all text-[11px]"
              >
                Demo Student
              </button>
              <button
                type="button"
                onClick={fillDemoAdmin}
                className="flex-1 bg-white border border-slate-300 py-1.5 px-2 rounded-xl font-bold hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all text-[11px]"
              >
                Demo Admin
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="bg-rose-50 text-rose-800 p-3 rounded-2xl text-xs font-semibold flex items-center border border-rose-200">
              <AlertCircle className="w-4 h-4 mr-2 shrink-0 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-2xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-all flex items-center justify-center text-sm disabled:opacity-50 mt-2"
            >
              {loading ? (
                <span>Logging in...</span>
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="text-center pt-2 text-xs text-slate-500">
            Don't have a student account?{' '}
            <Link to="/register" className="font-bold text-indigo-600 hover:text-indigo-700">
              Register here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
