# Accredian Enterprise - Next.js Rebuild

Hey there! This is my submission for the **Accredian Enterprise Page (Partial Clone)** assignment. 

I rebuilt the Accredian Enterprise landing page from the ground up using **Next.js 14 (App Router)** and **Tailwind CSS**, focusing on clean component structure, responsive design, smooth animations, and interactive lead capture features.

---

## 🔗 Links
- **Live Demo (Vercel):** https://accredian-website-sa24.vercel.app
- **GitHub Repository:** https://github.com/Eshwar-Tamminidi/Accredian_Website.git

---

## 💡 Technical Approach & Architecture

Rather than creating a single bloated page file, I deconstructed the landing page into **modular, single-responsibility React components**. This makes the project clean, easy to read, and simple to expand in the future.

### Key Highlights:
- **Next.js 14 App Router:** Built with standard App Router architecture (`app/page.js`, `app/layout.js`, `app/api/lead/route.js`).
- **Dark / Light Theme System:** Integrated a global `ThemeProvider` context with persistent `localStorage` preference. Anyone can toggle between Dark and Light mode right from the top navigation bar.
- **Continuous Partner Marquee:** Engineered a smooth, infinite left-to-right scrolling logo ticker for corporate partners (Bayer, ADP, HCL Tech, Reliance, IBM, CRIF) with gradient edge masks and hover-pause capability.
- **Bonus Lead Capture Form & API Route:** Created an interactive modal triggered by any CTA button on the page. Submitting the form fires a POST request to a serverless Next.js API route (`/api/lead`), handling input validation, loading states, and success feedback.

---

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   └── lead/
│   │       └── route.js          # Next.js Serverless API Route for Lead Submissions
│   ├── globals.css               # Tailwind CSS directives & custom keyframes
│   ├── layout.js                 # Root Layout & Metadata
│   └── page.js                   # Main Landing Page composing all UI sections
├── components/
│   ├── ThemeProvider.jsx         # Light / Dark mode React context provider
│   ├── Navbar.jsx                # Sticky navigation header with theme toggle & branding
│   ├── Hero.jsx                  # Hero section with value props & portal graphic
│   ├── StatsBanner.jsx           # Enterprise impact metrics
│   ├── ServicesFeatures.jsx      # Feature grid highlighting custom curricula
│   ├── ProgramsGrid.jsx          # Program tracks with interactive category filter tabs
│   ├── ClientPartners.jsx        # Smooth left-to-right logo marquee ticker
│   ├── Testimonials.jsx          # Executive customer reviews & rating cards
│   ├── LeadModal.jsx             # Interactive Lead Capture Modal with form validation
│   └── Footer.jsx                # Footer with quick links & contact details
└── README.md
```

---

## 🛠️ How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Eshwar-Tamminidi/Accredian_Website.git
   cd accredian-enterprise-clone
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production Build:**
   ```bash
   npm run build
   npm start
   ```

---

## 🤖 AI Usage & How I Used AI

Per the assignment instructions, I used AI tools (Antigravity / Claude) during development to speed up repetitive tasks. Here is an honest breakdown of where AI helped versus what I designed and implemented manually:

### Where AI Saved Me Time:
- **Tailwind Utility Scaffolding:** Quickly generating baseline flex/grid layouts and color utility classes matching Accredian's corporate theme.
- **Initial API Route Boilerplate:** Writing standard Next.js 14 `NextResponse` JSON boilerplate.

### What I Designed & Refined Manually:
- **Component Architecture:** Decoupled sections into clean, focused React components (`Hero`, `Navbar`, `ProgramsGrid`, `LeadModal`, `ClientPartners`).
- **Interactive State & Logic:** Designed the theme context (`ThemeProvider`), mobile drawer state, category filter logic, and modal submit workflow.
- **Custom Marquee Animation:** Wrote the continuous left-to-right CSS animation keyframes and gradient mask overlays for partner logos.
- **Edge Case & Bug Fixing:** Tested and verified full production builds (`npm run build`), resolving import aliases and path configurations.

---

## 🔮 What I Would Improve With More Time

1. **Database Persistence:** Connect the `/api/lead` route to a real database like PostgreSQL (via Prisma) or MongoDB so lead submissions persist permanently.
2. **Automated Email Notifications:** Integrate Resend or SendGrid to send automatic confirmation emails to users and instant Slack/Email alerts to the sales team.
3. **Headless CMS Integration:** Hook up program tracks to Contentful or Sanity CMS so non-technical team members can add or update courses dynamically.
4. **End-to-End Testing:** Add Cypress or Playwright integration tests for form submission and mobile navigation drawer interactions.
