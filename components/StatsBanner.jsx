'use client';

import { Users, Building2, BookOpen, TrendingUp } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function StatsBanner() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const stats = [
    {
      icon: Users,
      value: '50,000+',
      label: 'Professionals Upskilled',
      description: 'Engineers, Product Managers & Executives',
    },
    {
      icon: Building2,
      value: '100+',
      label: 'Enterprise Clients',
      description: 'Fortune 500 & Tech Leaders',
    },
    {
      icon: BookOpen,
      value: '40+',
      label: 'Custom Modules',
      description: 'Tailored to corporate goals',
    },
    {
      icon: TrendingUp,
      value: '95%',
      label: 'Retention & Completion',
      description: 'Industry-leading engagement rate',
    },
  ];

  return (
    <section id="stats" className={`py-16 transition-colors duration-300 border-y ${
      isDark
        ? 'bg-slate-900/60 border-slate-800/80 text-white'
        : 'bg-white border-slate-200 text-slate-900 shadow-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl border transition-all duration-300 group ${
                  isDark
                    ? 'glass-card border-slate-800 hover:border-brand-500/40'
                    : 'bg-slate-50 border-slate-200 hover:border-brand-500/40 hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${
                  isDark
                    ? 'bg-brand-500/10 border-brand-500/20 text-brand-400'
                    : 'bg-brand-50 border-brand-200 text-brand-600'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className={`text-3xl font-extrabold tracking-tight mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {stat.value}
                </div>
                <div className={`text-sm font-semibold mb-1 ${isDark ? 'text-brand-300' : 'text-brand-600'}`}>
                  {stat.label}
                </div>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
