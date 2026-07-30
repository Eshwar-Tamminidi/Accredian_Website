'use client';

import { ArrowRight, Sparkles, Award, CheckCircle2 } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function Hero({ onOpenLeadModal }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const bulletPoints = [
    'Customized Corporate Curriculum',
    'Live Industry Leader Mentorship',
    'Real-time Skills Analytics & Progress',
    'Flexible Hybrid & Self-Paced Learning',
  ];

  return (
    <section className={`relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Background Glows */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] rounded-full blur-[140px] pointer-events-none ${
        isDark ? 'bg-brand-500/15' : 'bg-brand-400/20'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-medium ${
              isDark
                ? 'bg-brand-500/10 border-brand-500/30 text-brand-300'
                : 'bg-brand-50 border-brand-200 text-brand-700'
            }`}>
              <Sparkles className="w-4 h-4 text-brand-500" />
              <span>Next-Gen Enterprise Upskilling Platform</span>
            </div>

            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Empower Your Workforce with <br />
              <span className="gradient-text">AI & Data Leadership</span>
            </h1>

            <p className={`text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}>
              Accredian Enterprise partners with Fortune 500 companies to design tailored upskilling programs in Data Science, Artificial Intelligence, Product Management, and Cloud Engineering.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl mx-auto lg:mx-0">
              {bulletPoints.map((item, idx) => (
                <div key={idx} className={`flex items-center gap-2.5 text-sm font-medium ${
                  isDark ? 'text-slate-200' : 'text-slate-700'
                }`}>
                  <CheckCircle2 className="w-4 h-4 text-brand-500 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onOpenLeadModal}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 shadow-xl shadow-brand-500/25 transition-all duration-200 flex items-center justify-center gap-3 text-base group"
              >
                <span>Request Enterprise Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#programs"
                className={`w-full sm:w-auto px-8 py-4 rounded-xl font-semibold border transition-colors text-center text-base ${
                  isDark
                    ? 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200'
                    : 'bg-white hover:bg-slate-100 border-slate-300 text-slate-800 shadow-sm'
                }`}
              >
                Explore Programs
              </a>
            </div>

            <p className={`text-xs pt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Trusted by 100+ global enterprises & 50,000+ business leaders worldwide.
            </p>
          </div>

          {/* Right Column Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className={`rounded-2xl p-6 sm:p-8 shadow-2xl border space-y-6 ${
                isDark
                  ? 'glass-card border-slate-800/80'
                  : 'bg-white border-slate-200 shadow-xl'
              }`}>
                <div className={`flex items-center justify-between border-b pb-4 ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className={`text-xs font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Enterprise Portal v2.4
                  </span>
                </div>

                <div className="space-y-4">
                  <div className={`rounded-xl p-4 border ${
                    isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        Team Skill Competency
                      </span>
                      <span className="text-xs font-bold text-brand-500">+38% YoY</span>
                    </div>
                    <div className={`w-full h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`}>
                      <div className="bg-gradient-to-r from-brand-500 to-indigo-500 h-full w-[84%] rounded-full" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className={`p-3.5 rounded-xl border text-center ${
                      isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className={`text-2xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>96.4%</div>
                      <div className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Program Completion</div>
                    </div>
                    <div className={`p-3.5 rounded-xl border text-center ${
                      isDark ? 'bg-slate-900/90 border-slate-800' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="text-2xl font-extrabold text-brand-500">4.9 / 5</div>
                      <div className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Satisfaction Rate</div>
                    </div>
                  </div>

                  <div className={`rounded-xl p-4 text-xs flex items-start gap-3 border ${
                    isDark
                      ? 'bg-brand-500/10 border-brand-500/30 text-brand-200'
                      : 'bg-brand-50 border-brand-200 text-brand-900'
                  }`}>
                    <Award className="w-5 h-5 text-brand-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Certified Corporate Partner
                      </div>
                      <p className={`text-[11px] mt-0.5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        Accredited by leading global universities and Fortune 500 tech councils.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
