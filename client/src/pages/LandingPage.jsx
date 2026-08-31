import React from 'react';
import { Link } from 'react-router-dom';
import MockupPreview from '../components/MockupPreview';
import { ArrowRight, Search, Send, TrendingUp, ShieldCheck, CheckCircle2, Building2, Users } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/70 via-slate-50 to-slate-50 pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Hero Content */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              <span className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-100/80 text-indigo-800 text-xs font-bold border border-indigo-200/60 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-indigo-600" />
                <span>Campus Recruitment Platform</span>
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
                Turn Your Campus <br />
                <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
                  Into Your Career.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Discover placement opportunities, apply with confidence, and track every step of your recruitment journey in one simple platform.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  to="/opportunities"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg transition-all flex items-center justify-center text-sm"
                >
                  Explore Opportunities
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link
                  to="/register"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold bg-white text-slate-800 hover:bg-slate-100 border border-slate-200/90 shadow-xs transition-all text-center text-sm"
                >
                  Get Started
                </Link>
              </div>

              {/* Trust Metrics */}
              <div className="pt-8 border-t border-slate-200/60 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                <div>
                  <p className="text-2xl font-black text-slate-900">100%</p>
                  <p className="text-xs font-medium text-slate-500">Verified Drives</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900">50+</p>
                  <p className="text-xs font-medium text-slate-500">Recruiting Partners</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-slate-900">Real-time</p>
                  <p className="text-xs font-medium text-slate-500">Status Tracking</p>
                </div>
              </div>
            </div>

            {/* Right Column: UI Mockup Preview */}
            <div className="lg:col-span-5">
              <MockupPreview />
            </div>

          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Simple 3-Step Process</span>
            <h2 className="text-3xl font-black text-slate-900 mt-1">How Campus Connect Works</h2>
            <p className="text-slate-500 text-sm mt-2">Designed to make campus recruitment seamless for every student.</p>
          </div>

          {/* Sophisticated Numbered Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 01 */}
            <div className="relative bg-slate-50/80 p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all group">
              <div className="text-4xl font-black text-indigo-600/30 group-hover:text-indigo-600 transition-colors mb-4">
                01
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Discover</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Find placement opportunities that match your skills, branch, and eligibility criteria from top companies.
              </p>
            </div>

            {/* Step 02 */}
            <div className="relative bg-slate-50/80 p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all group">
              <div className="text-4xl font-black text-indigo-600/30 group-hover:text-indigo-600 transition-colors mb-4">
                02
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Apply</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Submit applications effortlessly using your pre-verified student profile and resume URL link.
              </p>
            </div>

            {/* Step 03 */}
            <div className="relative bg-slate-50/80 p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all group">
              <div className="text-4xl font-black text-indigo-600/30 group-hover:text-indigo-600 transition-colors mb-4">
                03
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Track</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Follow your application status in real time from Applied to Shortlisted and Selected.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-950 text-slate-400 text-xs border-t border-slate-900 text-center">
        <p>© 2026 CAMPUS CONNECT – Modern Campus Placement Portal. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
