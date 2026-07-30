'use client';

import { useState } from 'react';
import { X, CheckCircle2, Loader2, Sparkles, Building, Mail, User, Phone, Users } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function LeadModal({ isOpen, onClose }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({
    fullName: '',
    corporateEmail: '',
    phone: '',
    companyName: '',
    teamSize: '10-50 employees',
    programInterest: 'Data Science & AI',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.corporateEmail || !formData.companyName) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Failed to send request. Please check your network connection.');
    } finally {
      setLoading(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setLoading(false);
    setError('');
    setFormData({
      fullName: '',
      corporateEmail: '',
      phone: '',
      companyName: '',
      teamSize: '10-50 employees',
      programInterest: 'Data Science & AI',
      message: '',
    });
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-200 ${
      isDark ? 'bg-slate-950/80' : 'bg-slate-900/60'
    }`}>
      <div className={`border rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden relative ${
        isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className={`absolute top-5 right-5 p-1.5 rounded-lg transition-colors z-10 ${
            isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          /* Success View */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Demo Request Received!</h3>
              <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Thank you, <span className="font-semibold text-brand-500">{formData.fullName}</span>. An Enterprise Learning Consultant from Accredian will reach out to <span className="underline">{formData.corporateEmail}</span> within 24 hours.
              </p>
            </div>
            <button
              onClick={resetAndClose}
              className="w-full py-3 rounded-xl font-bold text-white bg-brand-600 hover:bg-brand-500 transition-colors text-sm shadow-lg shadow-brand-500/25"
            >
              Done
            </button>
          </div>
        ) : (
          /* Form View */
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-brand-500 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Enterprise Consultation</span>
              </div>
              <h3 className={`text-2xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>Schedule Enterprise Demo</h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Transform your team with customized corporate upskilling programs.
              </p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-500 p-3 rounded-xl text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              
              <div>
                <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Full Name <span className="text-brand-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="e.g. Alex Johnson"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm transition-all focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 ${
                      isDark
                        ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Corporate Email <span className="text-brand-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="corporateEmail"
                      required
                      placeholder="alex@company.com"
                      value={formData.corporateEmail}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm transition-all focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm transition-all focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Company Name <span className="text-brand-500">*</span>
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="companyName"
                      required
                      placeholder="Acme Corp"
                      value={formData.companyName}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm transition-all focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    Team Size
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      name="teamSize"
                      value={formData.teamSize}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm transition-all appearance-none focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 ${
                        isDark
                          ? 'bg-slate-950 border-slate-800 text-white'
                          : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                    >
                      <option value="1-10 employees">1 - 10 employees</option>
                      <option value="10-50 employees">10 - 50 employees</option>
                      <option value="50-200 employees">50 - 200 employees</option>
                      <option value="200+ employees">200+ employees</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className={`block text-xs font-semibold mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  Program Focus
                </label>
                <select
                  name="programInterest"
                  value={formData.programInterest}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 border rounded-xl text-sm transition-all focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 ${
                    isDark
                      ? 'bg-slate-950 border-slate-800 text-white'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="Data Science & AI">Generative AI & Data Science</option>
                  <option value="Product Leadership">Executive Product Management</option>
                  <option value="Cloud & DevOps">Cloud Engineering & MLOps</option>
                  <option value="Custom Enterprise Solution">Custom Enterprise Solution</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 transition-all duration-200 shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 text-sm disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <span>Submit Demo Request</span>
                )}
              </button>

              <p className={`text-[11px] text-center ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                By submitting, you agree to our Privacy Policy and Enterprise Terms of Service.
              </p>
            </form>

          </div>
        )}

      </div>
    </div>
  );
}
