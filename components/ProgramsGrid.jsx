'use client';

import { useState } from 'react';
import { 
  BrainCircuit, 
  Database, 
  Cloud, 
  Code2, 
  Clock, 
  CheckCircle, 
  ArrowRight 
} from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function ProgramsGrid({ onOpenLeadModal }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Data Science & AI', 'Product Leadership', 'Cloud & DevOps'];

  const programs = [
    {
      title: 'Executive Program in Generative AI & MLOps',
      category: 'Data Science & AI',
      duration: '6 Months',
      format: 'Live Online + Corporate Mentorship',
      icon: BrainCircuit,
      highlights: [
        'LLM Fine-Tuning & Prompt Engineering',
        'Scalable MLOps Architecture',
        'Enterprise AI Safety & Governance',
      ],
      popular: true,
    },
    {
      title: 'Advanced Data Science & Decision Engineering',
      category: 'Data Science & AI',
      duration: '8 Months',
      format: 'Hybrid Hands-On Workshops',
      icon: Database,
      highlights: [
        'Predictive Analytics & Machine Learning',
        'Big Data Ecosystems (Spark & Databricks)',
        'Business Decision Frameworks',
      ],
      popular: false,
    },
    {
      title: 'Enterprise Cloud Architecture & DevOps Transformation',
      category: 'Cloud & DevOps',
      duration: '5 Months',
      format: 'Self-Paced + Live Code Reviews',
      icon: Cloud,
      highlights: [
        'Multi-Cloud Strategy (AWS/GCP/Azure)',
        'Kubernetes & Microservices at Scale',
        'Infrastructure as Code (Terraform)',
      ],
      popular: false,
    },
    {
      title: 'Executive Product Management for Tech Leaders',
      category: 'Product Leadership',
      duration: '6 Months',
      format: 'Weekend Masterclasses',
      icon: Code2,
      highlights: [
        'AI Product Strategy & Roadmap',
        'Customer-Centric UX & Growth Metrics',
        'Agile Leadership & Cross-Functional Teams',
      ],
      popular: true,
    },
  ];

  const filteredPrograms =
    activeCategory === 'All'
      ? programs
      : programs.filter((p) => p.category === activeCategory);

  return (
    <section id="programs" className={`py-24 transition-colors duration-300 ${
      isDark ? 'bg-slate-900/40 text-slate-100' : 'bg-white text-slate-900 shadow-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className={`text-xs uppercase font-bold tracking-widest ${isDark ? 'text-brand-400' : 'text-brand-600'}`}>
            Enterprise Curricula
          </h2>
          <p className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Industry-Aligned Upskilling Tracks
          </p>
          <p className={`text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Choose from specialized domain tracks designed to upgrade your talent pool with modern skillsets.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/25'
                  : isDark
                    ? 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPrograms.map((program, idx) => {
            const Icon = program.icon;
            return (
              <div
                key={idx}
                className={`rounded-2xl p-8 border flex flex-col justify-between transition-all duration-300 relative group ${
                  isDark
                    ? 'glass-card border-slate-800 hover:border-brand-500/50'
                    : 'bg-slate-50 border-slate-200 hover:border-brand-500/50 hover:shadow-lg'
                }`}
              >
                {program.popular && (
                  <span className={`absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-semibold border ${
                    isDark
                      ? 'bg-brand-500/20 text-brand-300 border-brand-500/30'
                      : 'bg-brand-100 text-brand-700 border-brand-300'
                  }`}>
                    Most Requested
                  </span>
                )}

                <div>
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-6 group-hover:scale-105 transition-transform ${
                    isDark
                      ? 'bg-brand-500/10 border-brand-500/20 text-brand-400'
                      : 'bg-brand-50 border-brand-200 text-brand-600'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className={`text-xs font-semibold uppercase tracking-wider ${
                    isDark ? 'text-brand-400' : 'text-brand-600'
                  }`}>
                    {program.category}
                  </span>

                  <h3 className={`text-xl font-bold mt-1 mb-4 leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {program.title}
                  </h3>

                  <div className={`flex items-center gap-4 text-xs mb-6 border-b pb-4 ${
                    isDark ? 'text-slate-400 border-slate-800' : 'text-slate-500 border-slate-200'
                  }`}>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>{program.duration}</span>
                    </div>
                    <span>•</span>
                    <div>{program.format}</div>
                  </div>

                  <div className="space-y-2.5 mb-8">
                    {program.highlights.map((item, hIdx) => (
                      <div key={hIdx} className={`flex items-start gap-2.5 text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        <CheckCircle className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onOpenLeadModal}
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm border transition-all flex items-center justify-center gap-2 group/btn ${
                    isDark
                      ? 'bg-slate-900 hover:bg-brand-600 text-slate-200 hover:text-white border-slate-800 hover:border-brand-500'
                      : 'bg-white hover:bg-brand-600 text-slate-800 hover:text-white border-slate-300 hover:border-brand-500 shadow-sm'
                  }`}
                >
                  <span>Request Program Brochure</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
