import { Link } from 'react-router-dom';
import CareerLensLogo from './CareerLensLogo';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-default)] bg-[var(--color-bg-primary)]">
      <div className="page-container py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="space-y-3.5">
            <Link to="/" className="flex items-center gap-2 no-underline group">
              <CareerLensLogo className="w-6 h-6 transition-transform duration-150 group-hover:scale-105" />
              <span className="text-[14px] font-semibold text-[var(--color-text-primary)] tracking-tight">
                CareerLens AI
              </span>
            </Link>
            <p className="text-xs sm:text-[13px] text-[var(--color-text-muted)] leading-relaxed max-w-xs">
              Structured career intelligence, Bangladesh job matching, scholarships, and AI advisory for graduates and employers.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[var(--color-bg-card)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] border border-[var(--color-border-default)] transition-colors"
                title="LinkedIn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="https://github.com/samihaTanika/CareerLens-Ai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[var(--color-bg-card)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] border border-[var(--color-border-default)] transition-colors"
                title="GitHub"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* For Students */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-primary)] mb-3.5">
              Candidates
            </h4>
            <ul className="space-y-2.5 list-none">
              {[
                { to: '/analyze', label: 'Upload CV' },
                { to: '/dashboard', label: 'Career Matches' },
                { to: '/jobs', label: 'Job Search' },
                { to: '/jobs?sector=remote', label: 'Remote Jobs' },
                { to: '/scholarships', label: 'Scholarships' },
                { to: '/history', label: 'Analysis History' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors no-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Companies */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-primary)] mb-3.5">
              Employers
            </h4>
            <ul className="space-y-2.5 list-none">
              {[
                { to: '/company/dashboard', label: 'Employer Dashboard' },
                { to: '/company/jobs/new', label: 'Post Opening' },
                { to: '/register', label: 'Register Company' },
                { to: '/jobs', label: 'Browse All Openings' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors no-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-primary)] mb-3.5">
              Platform
            </h4>
            <ul className="space-y-2.5 list-none text-[13px] text-[var(--color-text-muted)]">
              <li>React 19 + Tailwind CSS</li>
              <li>FastAPI + PyMuPDF + spaCy</li>
              <li>83 Bangladesh Career Sectors</li>
              <li>BDJobs &amp; Teletalk Indexed</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-[var(--color-border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-text-muted)]">
          <p>&copy; {new Date().getFullYear()} CareerLens AI. Built for clarity and speed.</p>
          <p className="font-mono-meta text-[11px]">Bangladesh &amp; Global Career Intelligence</p>
        </div>
      </div>
    </footer>
  );
}
