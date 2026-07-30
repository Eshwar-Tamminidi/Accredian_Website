'use client';

import { ArrowUpRight, Github, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function Footer({ onOpenLeadModal }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <footer className={`transition-colors duration-300 border-t pt-16 pb-12 text-sm ${
      isDark
        ? 'bg-slate-950 border-slate-900 text-slate-400'
        : 'bg-white border-slate-200 text-slate-600'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b ${
          isDark ? 'border-slate-900' : 'border-slate-200'
        }`}>
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <span className={`text-xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                accredian <span className="text-brand-500 font-normal">Enterprise</span>
              </span>
            </div>

            <p className={`text-sm max-w-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Accredian Enterprise is a leading workforce upskilling partner helping organizations build future-proof capabilities in Generative AI, Data Science, Product Leadership, and Cloud Engineering.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a href="#" className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-brand-500'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-brand-500'
              }`}>
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-brand-500'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-brand-500'
              }`}>
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors ${
                isDark
                  ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:border-brand-500'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900 hover:border-brand-500'
              }`}>
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 1: Enterprise Programs */}
          <div className="space-y-3">
            <h4 className={`text-xs uppercase font-bold tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Enterprise Curricula
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#programs" className="hover:text-brand-500 transition-colors">Generative AI & MLOps</a></li>
              <li><a href="#programs" className="hover:text-brand-500 transition-colors">Data Science & Analytics</a></li>
              <li><a href="#programs" className="hover:text-brand-500 transition-colors">Cloud Architecture</a></li>
              <li><a href="#programs" className="hover:text-brand-500 transition-colors">Executive Product Mgmt</a></li>
              <li><a href="#programs" className="hover:text-brand-500 transition-colors">Custom Corporate Tracks</a></li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-3">
            <h4 className={`text-xs uppercase font-bold tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#features" className="hover:text-brand-500 transition-colors">Workforce Transformation</a></li>
              <li><a href="#features" className="hover:text-brand-500 transition-colors">Executive Mentorship</a></li>
              <li><a href="#stats" className="hover:text-brand-500 transition-colors">Enterprise Analytics</a></li>
              <li><a href="#clients" className="hover:text-brand-500 transition-colors">Client Case Studies</a></li>
              <li>
                <button onClick={onOpenLeadModal} className="text-brand-500 hover:text-brand-600 font-semibold flex items-center gap-1">
                  <span>Schedule Consultation</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-3">
            <h4 className={`text-xs uppercase font-bold tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Enterprise Contact
            </h4>
            <div className={`space-y-2 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-500" />
                <span>enterprise@accredian.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-500" />
                <span>+1 (800) 555-ACCRED</span>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <MapPin className="w-3.5 h-3.5 text-brand-500 flex-shrink-0 mt-0.5" />
                <span>San Francisco, CA & New Delhi, India</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4 ${
          isDark ? 'text-slate-500' : 'text-slate-500'
        }`}>
          <p>© {new Date().getFullYear()} Accredian Enterprise. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Security & SOC2</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
