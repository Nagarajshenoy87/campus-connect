import React, { useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import JobCard from '../components/JobCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { Search, MapPin, Filter, Briefcase, RotateCcw } from 'lucide-react';

const Opportunities = () => {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myApplicationJobIds, setMyApplicationJobIds] = useState(new Set());

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedJobType, setSelectedJobType] = useState('All');

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (selectedLocation !== 'All') params.location = selectedLocation;
      if (selectedJobType !== 'All') params.jobType = selectedJobType;

      const { data } = await API.get('/jobs', { params });
      setJobs(data);

      if (user && user.role === 'student') {
        const myAppsRes = await API.get('/applications/my-applications');
        const appliedSet = new Set(myAppsRes.data.map((app) => app.job?._id));
        setMyApplicationJobIds(appliedSet);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error fetching opportunities:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [selectedLocation, selectedJobType]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Find Your Next Opportunity</h1>
        <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1">Explore verified campus placement drives from top technology companies.</p>
      </div>

      {/* SaaS Search & Filter Bar */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/90 shadow-xs space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search jobs, companies, or skills..."
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200/90 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-xs transition-all shadow-xs shrink-0"
          >
            Search
          </button>
        </form>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-100 text-xs font-semibold">
          <span className="text-slate-500 flex items-center">
            <Filter className="w-3.5 h-3.5 mr-1.5 text-indigo-600" />
            Filter By:
          </span>

          <div className="flex items-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="bg-slate-50 border border-slate-200/90 rounded-xl px-3 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Locations</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Pune">Pune</option>
              <option value="Gurugram">Gurugram</option>
              <option value="Noida">Noida</option>
              <option value="Chennai">Chennai</option>
            </select>
          </div>

          <div className="flex items-center space-x-1.5">
            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedJobType}
              onChange={(e) => setSelectedJobType(e.target.value)}
              className="bg-slate-50 border border-slate-200/90 rounded-xl px-3 py-1.5 text-xs text-slate-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          {(searchTerm || selectedLocation !== 'All' || selectedJobType !== 'All') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedLocation('All');
                setSelectedJobType('All');
              }}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-bold inline-flex items-center ml-auto"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <Loader message="Searching placement opportunities..." />
      ) : jobs.length === 0 ? (
        <EmptyState
          title="No Opportunities Found"
          message="Try broadening your search term or filter criteria."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              isApplied={myApplicationJobIds.has(job._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Opportunities;
