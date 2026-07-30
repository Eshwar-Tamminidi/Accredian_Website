'use client';

import { 
  Target, 
  Cpu, 
  BarChart3, 
  UserCheck, 
  Layers, 
  Clock, 
  ArrowUpRight 
} from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function ServicesFeatures({ onOpenLeadModal }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const features = [
    {
      icon: Target,
      title: 'Custom Curricula for Enterprise',
      description: 'We co-create training paths tailored specifically to your company’s tech stack, data architecture, and strategic goals.',
    },
    {
      icon: Cpu,
      title: 'Generative AI & Tech Specializations',
      description: 'Upskill engineering teams in Large Language Models (LLMs), Data Engineering, MLOps, and modern Cloud Infrastructure.',
    },
    {
      icon: UserCheck,
      title: '1-on-1 Executive Mentorship',
      description: 'Direct mentorship from Fortune 500 tech leaders and domain experts to guide real-world project execution.',
    },
    {
      icon: BarChart3,
      title: 'Real-Time ROI & Skills Analytics',
      description: 'Track employee progression, assessment scores, and capability maturity through our enterprise reporting dashboard.',
    },
    {
      icon: Layers,
      title: 'Hands-on Corporate Capstones',
      description: 'Employees work on actual internal corporate challenges, turning learning into immediate business value.',
    },
    {
      icon: Clock,
      title: 'Flexible Hybrid & Self-Paced Delivery',
      description: 'Modular schedules designed to fit busy employee workflows without compromising ongoing productivity.',
    },
  ];

  return (
    <section id="features" className={`py-24 transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className={`text-xs uppercase font-bold tracking-widest ${isDark ? 'text-brand-400' : 'text-brand-600'}`}>
            Why Accredian Enterprise
          </h2>
          <p className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Designed to Build High-Performance Engineering & Data Teams
          </p>
          <p className={`text-base sm:text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Our end-to-end workforce transformation ecosystem delivers measurable impact across every level of your enterprise.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className={`rounded-2xl p-8 border transition-all duration-300 hover:-translate-y-1 group ${
                  isDark
                    ? 'bg-slate-900/60 border-slate-800 hover:border-brand-500/40'
                    : 'bg-white border-slate-200 hover:border-brand-500/40 hover:shadow-lg'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${
                  isDark
                    ? 'bg-brand-500/10 border-brand-500/20 text-brand-400'
                    : 'bg-brand-50 border-brand-200 text-brand-600'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className={`text-xl font-bold mb-3 transition-colors ${
                  isDark ? 'text-white group-hover:text-brand-300' : 'text-slate-900 group-hover:text-brand-600'
                }`}>
                  {feature.title}
                </h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className={`mt-16 rounded-2xl p-8 sm:p-12 border flex flex-col md:flex-row items-center justify-between gap-8 ${
          isDark
            ? 'glass-card border-slate-800'
            : 'bg-white border-slate-200 shadow-xl'
        }`}>
          <div className="space-y-2 text-center md:text-left">
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Need a custom training program for your team?
            </h3>
            <p className={`text-sm max-w-xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Schedule a 30-minute strategic consultation with our Enterprise Learning Solutions team.
            </p>
          </div>
          <button
            onClick={onOpenLeadModal}
            className="px-8 py-4 rounded-xl text-sm font-bold text-white bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-500/20 flex items-center gap-2 flex-shrink-0 transition-colors"
          >
            <span>Talk to Learning Advisor</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
