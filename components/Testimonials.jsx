'use client';

import { Star, Quote } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function Testimonials() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const reviews = [
    {
      quote:
        'Accredian Enterprise transformed our data engineering team within 4 months. The custom MLOps curriculum was directly applicable to our production pipeline.',
      author: 'Rajesh Sharma',
      role: 'VP of Engineering',
      company: 'Enterprise Data Corp',
      rating: 5,
    },
    {
      quote:
        'The hands-on capstone project helped us automate 30% of internal analytics processes. Exceptional mentorship from real industry veterans.',
      author: 'Sarah Jenkins',
      role: 'Director of Talent & L&D',
      company: 'Global Fintech Solutions',
      rating: 5,
    },
    {
      quote:
        'Finding high-quality Generative AI upskilling for senior software architects was tough until we partnered with Accredian Enterprise. Highly recommended.',
      author: 'Vikram Mehta',
      role: 'Chief Technology Officer',
      company: 'CloudScale Systems',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className={`py-24 transition-colors duration-300 ${
      isDark ? 'bg-slate-900/60 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className={`text-xs uppercase font-bold tracking-widest ${isDark ? 'text-brand-400' : 'text-brand-600'}`}>
            Success Stories
          </h2>
          <p className={`text-3xl sm:text-4xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            What Executive Leaders Say
          </p>
          <p className={`text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Hear from leaders who modernized their workforce capabilities with Accredian Enterprise.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 border flex flex-col justify-between transition-all duration-300 ${
                isDark
                  ? 'glass-card border-slate-800 hover:border-brand-500/40'
                  : 'bg-white border-slate-200 hover:border-brand-500/40 hover:shadow-lg'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <Quote className={`w-8 h-8 ${isDark ? 'text-brand-500/30' : 'text-brand-500/40'}`} />

                <p className={`text-sm leading-relaxed italic ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  "{rev.quote}"
                </p>
              </div>

              <div className={`mt-8 pt-6 border-t flex items-center justify-between ${
                isDark ? 'border-slate-800/80' : 'border-slate-200'
              }`}>
                <div>
                  <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{rev.author}</h4>
                  <p className={`text-xs font-medium ${isDark ? 'text-brand-300' : 'text-brand-600'}`}>{rev.role}</p>
                  <p className={`text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{rev.company}</p>
                </div>
                <div className={`w-9 h-9 rounded-full border flex items-center justify-center font-bold text-xs ${
                  isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-300 text-slate-700'
                }`}>
                  {rev.author[0]}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
