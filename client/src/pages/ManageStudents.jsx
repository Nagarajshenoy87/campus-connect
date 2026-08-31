import React, { useState, useEffect } from 'react';
import API from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import { Mail, ExternalLink } from 'lucide-react';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const { data } = await API.get('/users/students');
        setStudents(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading students:', error);
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <Loader message="Loading registered student records..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Student Directory</h1>
        <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Directory of all students registered on the Campus Connect placement portal.</p>
      </div>

      {students.length === 0 ? (
        <EmptyState
          title="No Students Registered"
          message="No student accounts have been created yet."
        />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead className="bg-slate-50/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-100">
                <tr>
                  <th className="py-3.5 px-6">Student Name & Email</th>
                  <th className="py-3.5 px-6">Branch & College</th>
                  <th className="py-3.5 px-6">CGPA</th>
                  <th className="py-3.5 px-6">Graduation Year</th>
                  <th className="py-3.5 px-6">Skills</th>
                  <th className="py-3.5 px-6 text-right">Resume Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((student) => (
                  <tr key={student._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs shrink-0">
                          {student.name ? student.name.charAt(0).toUpperCase() : 'S'}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{student.name}</p>
                          <p className="text-[11px] text-slate-400 font-normal flex items-center">
                            <Mail className="w-3 h-3 mr-1 text-slate-400" />
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-bold text-slate-900">{student.branch || 'CSE'}</p>
                      <p className="text-[11px] text-slate-500 font-normal truncate max-w-xs">{student.college || 'N/A'}</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                        {student.cgpa || 'N/A'} CGPA
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-700 font-bold">
                      {student.graduationYear || '2026'}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {student.skills && student.skills.length > 0 ? (
                          student.skills.slice(0, 3).map((skill, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700">
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 italic">None</span>
                        )}
                        {student.skills && student.skills.length > 3 && (
                          <span className="text-[10px] text-slate-400">+{student.skills.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      {student.resume ? (
                        <a
                          href={student.resume}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center text-xs font-bold text-indigo-600 hover:text-indigo-800"
                        >
                          Resume
                          <ExternalLink className="w-3 h-3 ml-1" />
                        </a>
                      ) : (
                        <span className="text-slate-400 italic">No link</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageStudents;
