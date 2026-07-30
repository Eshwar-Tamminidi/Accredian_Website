import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Accredian Enterprise | Workforce Upskilling & Talent Transformation',
  description: 'Transform your organization with custom executive upskilling in Data Science, AI, Product Management, and Leadership. Built for modern enterprises.',
  keywords: ['Accredian Enterprise', 'Corporate Training', 'Executive Upskilling', 'AI Training for Enterprises', 'Corporate Data Science'],
  openGraph: {
    title: 'Accredian Enterprise | Workforce Upskilling',
    description: 'Custom corporate upskilling programs for enterprise teams.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-brand-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
