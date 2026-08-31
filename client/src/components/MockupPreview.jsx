import React from 'react';
import { MapPin, DollarSign, Sparkles } from 'lucide-react';

const MockupPreview = () => {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Subtle Ambient Glow */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 to-blue-500 opacity-20 blur-xl"></div>

      {/* Main SaaS Card Container */}
      <div className="relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-indigo-950/5">
        {/* Mock Window Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
            <span className="text-[11px] font-medium text-slate-400 ml-2">campusconnect.app/dashboard</span>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
            <Sparkles className="w-3 h-3 mr-1" />
            Active Drive
          </span>
        </div>

        {/* Mock Student Greeting */}
        <div className="flex items-center justify-between mb-5 bg-gradient-to-r from-indigo-50 to-blue-50/50 p-3.5 rounded-2xl border border-indigo-100/60">
          <div>
            <p className="text-xs font-bold text-slate-900">Good morning, Alex 👋</p>
            <p className="text-[11px] text-slate-500">Computer Science & Engineering • CGPA 8.8</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
            A
          </div>
        </div>

        {/* Quick Summary Stats Row */}
        <div className="grid grid-cols-3 gap-2.5 mb-5 text-center">
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <p className="text-[10px] text-slate-400 font-semibold uppercase">Applied</p>
            <p className="text-base font-extrabold text-slate-800">4</p>
          </div>
          <div className="bg-amber-50/60 p-2.5 rounded-xl border border-amber-100">
            <p className="text-[10px] text-amber-600 font-semibold uppercase">Shortlisted</p>
            <p className="text-base font-extrabold text-amber-700">2</p>
          </div>
          <div className="bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-100">
            <p className="text-[10px] text-emerald-600 font-semibold uppercase">Selected</p>
            <p className="text-base font-extrabold text-emerald-700">1</p>
          </div>
        </div>

        {/* Featured Mock Drive Card */}
        <div className="rounded-2xl border border-slate-200/90 p-4 bg-white shadow-xs hover:border-indigo-200 transition-colors">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                T
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900">Full Stack Engineer</h4>
                <p className="text-[11px] text-slate-500 font-medium">TechNova Systems</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
              Shortlisted 🎉
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-600 pt-2.5 border-t border-slate-100">
            <span className="flex items-center">
              <MapPin className="w-3 h-3 text-indigo-500 mr-1" />
              Bangalore
            </span>
            <span className="font-semibold text-slate-900 flex items-center">
              <DollarSign className="w-3 h-3 text-emerald-500 mr-0.5" />
              12 LPA
            </span>
            <span className="text-indigo-600 font-semibold">View Drive →</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MockupPreview;
