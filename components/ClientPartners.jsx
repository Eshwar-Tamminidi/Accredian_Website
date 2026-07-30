'use client';

import { ShieldCheck, Globe, Lock } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function ClientPartners() {
  const { theme } = useTheme();

  // Corporate partners with official Google Cloud Storage image URLs
  const corporatePartners = [
    {
      name: 'Bayer',
      tag: 'Life Sciences & Pharma',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/bayer.svg',
    },
    {
      name: 'ADP',
      tag: 'Human Capital Tech',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/adp.svg',
    },
    {
      name: 'HCL Tech',
      tag: 'IT & Enterprise Services',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/hcl.png',
    },
    {
      name: 'Reliance',
      tag: 'Energy & Digital Services',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/rel.png',
    },
    {
      name: 'IBM',
      tag: 'Hybrid Cloud & AI',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/ibm.png',
    },
    {
      name: 'CRIF',
      tag: 'Credit Bureau & Analytics',
      logo: 'https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/crif.png',
    },
  ];

  // Repeat for continuous seamless marquee loop
  const marqueeList = [
    ...corporatePartners,
    ...corporatePartners,
    ...corporatePartners,
  ];

  const isDark = theme === 'dark';

  return (
    <section
      id="clients"
      className={`py-20 transition-colors duration-300 overflow-hidden border-t ${
        isDark
          ? 'bg-slate-950 border-slate-800/80 text-white'
          : 'bg-slate-100 border-slate-200 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className={`text-xs uppercase font-bold tracking-widest mb-2 ${isDark ? 'text-brand-400' : 'text-brand-600'}`}>
            Global Partners & Trust
          </h2>
          <p className={`text-2xl sm:text-3xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Trusted by Forward-Thinking Enterprise Teams
          </p>
        </div>
      </div>

      {/* Continuous Left-to-Right Logo Marquee Track */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Gradient Edge Masks */}
        <div className={`pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r z-10 ${
          isDark ? 'from-slate-950 to-transparent' : 'from-slate-100 to-transparent'
        }`} />
        <div className={`pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l z-10 ${
          isDark ? 'from-slate-950 to-transparent' : 'from-slate-100 to-transparent'
        }`} />

        {/* Marquee Track */}
        <div className="animate-marquee-ltr flex items-center gap-6">
          {marqueeList.map((partner, idx) => (
            <div
              key={idx}
              className={`w-60 shrink-0 rounded-xl p-5 border flex flex-col items-center justify-center text-center transition-all duration-300 group shadow-md ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 hover:border-brand-500/50 hover:bg-slate-900'
                  : 'bg-white border-slate-200 hover:border-brand-500/50 hover:shadow-xl'
              }`}
            >
              {/* Partner Logo Image */}
              <div className={`h-14 w-full flex items-center justify-center p-2 mb-2.5 rounded-lg border group-hover:scale-105 transition-transform ${
                isDark
                  ? 'bg-slate-950/70 border-slate-800/80'
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="max-h-9 max-w-[130px] object-contain"
                />
              </div>

              <span className={`text-sm font-bold whitespace-nowrap transition-colors ${
                isDark ? 'text-white group-hover:text-brand-300' : 'text-slate-900 group-hover:text-brand-600'
              }`}>
                {partner.name}
              </span>
              <span className={`text-[11px] font-medium mt-0.5 whitespace-nowrap ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {partner.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className={`pt-8 border-t flex flex-wrap items-center justify-center gap-8 text-xs font-medium ${
          isDark ? 'border-slate-900 text-slate-400' : 'border-slate-200 text-slate-600'
        }`}>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-500" />
            <span>ISO 27001 Certified Security</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-brand-500" />
            <span>Enterprise GDPR & SOC2 Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-brand-500" />
            <span>Global Multi-Region Deployment</span>
          </div>
        </div>
      </div>
    </section>
  );
}
