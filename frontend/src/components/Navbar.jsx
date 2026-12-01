import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useKeepAlive } from '../context/KeepAliveContext';
import { useChat } from '../context/ChatContext';
import { useTheme } from '../context/ThemeContext';
import CareerLensLogo from './CareerLensLogo';
import ProfessionDropdown from './ProfessionDropdown';

const studentLinks = [
  { to: '/', label: 'Home' },
  { to: '/analyze', label: 'Upload CV' },
  { to: '/dashboard', label: 'Matches' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/scholarships', label: 'Scholarships' },
];

const companyLinks = [
  { to: '/', label: 'Home' },
  { to: '/company/dashboard', label: 'Dashboard' },
  { to: '/company/jobs/new', label: 'Post Job' },
  { to: '/jobs', label: 'Browse Jobs' },
];

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/analyze', label: 'Upload CV' },
  { to: '/dashboard', label: 'Matches' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/scholarships', label: 'Scholarships' },
];

function ThemeIcon({ isDark }) {
  return isDark ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isCompany, logout } = useAuth();
  const { status, latencyMs } = useKeepAlive();
  const { openChat } = useChat();
  const { isDark, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = isAuthenticated
    ? isCompany
      ? companyLinks
      : studentLinks
    : publicLinks;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border-default)] bg-[var(--color-nav-bg)] backdrop-blur-xl">
      <div className="page-container">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline group shrink-0" id="nav-logo">
            <CareerLensLogo className="w-6 h-6 transition-transform duration-150 group-hover:scale-105" />
            <span className="text-[14px] font-semibold text-[var(--color-text-primary)] tracking-[-0.02em]">
              CareerLens
            </span>
          </Link>

          {/* Desktop Center Navigation */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors duration-150 no-underline whitespace-nowrap ${
                    isActive
                      ? 'text-[var(--color-text-primary)] bg-[var(--color-bg-secondary)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]/60'
                  }`
                }
                id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {link.label}
              </NavLink>
            ))}

            <ProfessionDropdown variant="navbar" buttonLabel="Professions" className="ml-1" />

            {/* Clean AI Assistant Trigger */}
            <button
              type="button"
              onClick={openChat}
              className="ml-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]/70 transition-colors cursor-pointer whitespace-nowrap"
              title="Open CareerLens AI Assistant"
              id="nav-ai-chat"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>AI Assistant</span>
            </button>
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Subtle Engine Status Indicator */}
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono-meta text-[var(--color-text-muted)] border border-[var(--color-border-default)] bg-[var(--color-bg-card)]"
              title={status === 'online' ? `Cloud engine online (${latencyMs || 100}ms)` : 'Connecting to cloud engine...'}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  status === 'online' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'
                }`}
              />
              <span>{status === 'online' ? 'Online' : 'Syncing'}</span>
            </div>

            {/* Theme Toggle (Light <-> Linear Dark) */}
            <button
              type="button"
              onClick={toggleTheme}
              id="theme-toggle"
              className="p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] border border-[var(--color-border-default)] transition-colors cursor-pointer"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode (Linear Black)'}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <ThemeIcon isDark={isDark} />
            </button>

            {isAuthenticated ? (
              <>
                <Link
                  to={isCompany ? '/company/dashboard' : '/profile'}
                  className="flex items-center gap-2 px-2.5 py-1 rounded-lg text-[13px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors no-underline border border-[var(--color-border-default)]"
                >
                  <span className="w-5 h-5 rounded-full bg-[var(--color-accent-primary-light)] text-[var(--color-accent-primary)] flex items-center justify-center text-[11px] font-semibold">
                    {isCompany
                      ? (user?.profile?.company_name?.charAt(0) || 'C')
                      : (user?.profile?.full_name?.charAt(0) || 'U')}
                  </span>
                  <span className="max-w-[110px] truncate">
                    {isCompany ? user?.profile?.company_name : user?.profile?.full_name}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={logout}
                  className="px-2.5 py-1.5 rounded-md text-[12px] font-medium text-[var(--color-text-muted)] hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-md text-[13px] font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors no-underline whitespace-nowrap"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center px-3.5 py-1.5 rounded-lg linear-cta text-[13px] no-underline whitespace-nowrap shadow-xs"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={openChat}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--color-text-primary)] bg-[var(--color-bg-card)] border border-[var(--color-border-default)] active:scale-95 transition-all cursor-pointer"
              title="Open AI Career Assistant"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>AI</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              id="theme-toggle-mobile"
              className="p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] bg-[var(--color-bg-card)] border border-[var(--color-border-default)] transition-colors cursor-pointer"
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <ThemeIcon isDark={isDark} />
            </button>

            <button
              type="button"
              className="p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              id="nav-mobile-toggle"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                {mobileOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[var(--color-border-default)] bg-[var(--color-bg-primary)] px-4 py-4 space-y-2 shadow-xl animate-fade-in max-h-[calc(100dvh-56px)] overflow-y-auto">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openChat();
            }}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-default)] text-left transition-all cursor-pointer mb-2"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[var(--color-accent-primary-light)] text-[var(--color-accent-primary)] flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-medium text-[var(--color-text-primary)]">AI Career Assistant</div>
                <div className="text-xs text-[var(--color-text-muted)]">CV advice, jobs &amp; scholarships</div>
              </div>
            </div>
            <span className="text-xs font-medium text-[var(--color-accent-primary)] shrink-0">Open &rarr;</span>
          </button>

          <div className="mb-2">
            <ProfessionDropdown
              variant="hero"
              buttonLabel="Browse 83 Professions"
              onSelectProfession={(cat) => {
                setMobileOpen(false);
                navigate(`/jobs?search=${encodeURIComponent(cat.name)}&sector=${cat.is_government ? 'government' : 'private'}`);
              }}
            />
          </div>

          <div className="space-y-0.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors no-underline ${
                    isActive
                      ? 'text-[var(--color-text-primary)] bg-[var(--color-bg-secondary)]'
                      : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]/60'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="pt-3 border-t border-[var(--color-border-default)] mt-3 space-y-2">
            {isAuthenticated ? (
              <>
                <Link
                  to={isCompany ? '/company/dashboard' : '/profile'}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2 rounded-lg text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] no-underline"
                >
                  {isCompany ? user?.profile?.company_name : user?.profile?.full_name}
                </Link>
                <button
                  type="button"
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="block w-full text-left px-3.5 py-2 rounded-lg text-sm font-medium text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                >
                  Sign out
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-4 rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-card)] text-[var(--color-text-primary)] text-sm font-medium text-center no-underline"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-4 rounded-lg linear-cta text-sm text-center no-underline"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
