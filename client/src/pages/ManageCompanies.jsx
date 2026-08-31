import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Loader from '../components/Loader';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import { Plus, Edit2, Trash2, Building2, MapPin, Globe } from 'lucide-react';

const ManageCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: '',
    website: '',
    logo: ''
  });
  const [saving, setSaving] = useState(false);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/companies');
      setCompanies(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching companies:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const openAddModal = () => {
    setEditingCompany(null);
    setFormData({
      name: '',
      description: '',
      location: '',
      website: '',
      logo: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (company) => {
    setEditingCompany(company);
    setFormData({
      name: company.name || '',
      description: company.description || '',
      location: company.location || '',
      website: company.website || '',
      logo: company.logo || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (editingCompany) {
        await API.put(`/companies/${editingCompany._id}`, formData);
      } else {
        await API.post('/companies', formData);
      }
      setSaving(false);
      setIsModalOpen(false);
      fetchCompanies();
    } catch (error) {
      console.error('Save company error:', error);
      setSaving(false);
    }
  };

  const handleDelete = async (companyId) => {
    if (window.confirm('Are you sure you want to remove this company?')) {
      try {
        await API.delete(`/companies/${companyId}`);
        fetchCompanies();
      } catch (error) {
        console.error('Delete company error:', error);
      }
    }
  };

  if (loading) {
    return <Loader message="Loading partner companies..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Manage Companies</h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Corporate hiring partners participating in campus recruitment.</p>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center px-5 py-2.5 rounded-2xl font-bold bg-indigo-600 hover:bg-indigo-700 text-white text-xs shadow-xs transition-all"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Add New Company
        </button>
      </div>

      {companies.length === 0 ? (
        <EmptyState
          title="No Companies Registered"
          message="Click 'Add New Company' to register corporate hiring partners."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <div key={company._id} className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3.5">
                    {company.logo ? (
                      <img
                        src={company.logo}
                        alt={company.name}
                        className="w-12 h-12 rounded-2xl object-cover border border-slate-100 shadow-xs"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 font-black text-lg">
                        {company.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{company.name}</h3>
                      <p className="text-xs text-slate-500 font-semibold flex items-center mt-0.5">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
                        {company.location}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 mb-4 font-normal">{company.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                {company.website ? (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-xs font-bold text-indigo-600 hover:text-indigo-800"
                  >
                    <Globe className="w-3.5 h-3.5 mr-1" />
                    Website
                  </a>
                ) : (
                  <span className="text-xs text-slate-400">No website link</span>
                )}

                <div className="flex space-x-1">
                  <button
                    onClick={() => openEditModal(company)}
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(company._id)}
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCompany ? 'Edit Company Information' : 'Add New Company'}
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-medium">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Company Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="TechNova Systems"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Location *</label>
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Bangalore, India"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Website URL</label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              placeholder="https://company.example.com"
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Logo Image URL</label>
            <input
              type="url"
              value={formData.logo}
              onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Company Description *</label>
            <textarea
              rows="3"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Overview of company products and software services..."
              className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200/90 rounded-2xl font-semibold focus:bg-white focus:outline-none"
            />
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="flex-1 py-2.5 rounded-2xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-2.5 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 shadow-xs disabled:opacity-50"
            >
              {saving ? 'Saving...' : editingCompany ? 'Update Company' : 'Add Company'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageCompanies;
