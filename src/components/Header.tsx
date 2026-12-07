import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { User, Menu, X, ChevronDown, Database, Cloud } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import type { StudentProfile } from '../types/student';

interface HeaderProps {
  profile: StudentProfile;
  onEditProfile: () => void;
}

export default function Header({ profile, onEditProfile }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [subjectsOpen, setSubjectsOpen] = useState(false);
  const [mobileSubjectsOpen, setMobileSubjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSubjectsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setSubjectsOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (mobileMenuOpen) setMobileMenuOpen(false);

    if (location.pathname === '/' && !location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isDataScienceRoute =
    location.pathname.startsWith('/data-science') ||
    location.pathname === '/experiments' ||
    location.pathname === '/modules' ||
    location.pathname.startsWith('/experiment');

  const isCloudComputingRoute = location.pathname.startsWith('/cloud-computing');
  const isSubjectsActive = isDataScienceRoute || isCloudComputingRoute;

  // Dynamic brand label reflecting active subject or main portal
  const brandTitle = isCloudComputingRoute ? 'CLOUD' : 'DS';
  const brandAccent = 'LAB';
  const brandSubtitle = isCloudComputingRoute
    ? 'Cloud Computing Laboratory'
    : 'Data Science & Cloud Portal';

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    if (href === '/cloud-computing') return isCloudComputingRoute;
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        background: isDark
          ? 'rgba(9,17,31,0.90)'
          : 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderColor: 'var(--c-border)',
        boxShadow: isDark
          ? '0 1px 0 rgba(255,255,255,0.04), 0 4px 20px rgba(0,0,0,0.3)'
          : '0 1px 0 var(--c-border), 0 4px 20px rgba(15,28,46,0.05)',
      }}
    >
      <div className="container-max">
        <div className="flex items-center justify-between gap-3" style={{ height: 64 }}>
          {/* LEFT — Brand Logo */}
          <a
            href="/"
            onClick={handleHomeClick}
            className="flex items-center gap-3 flex-shrink-0 group cursor-pointer"
            aria-label="Academic Lab Home"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md transition-transform duration-200 group-hover:scale-105"
              style={{
                background: isCloudComputingRoute
                  ? 'linear-gradient(135deg, #2563EB 0%, #0EA5A8 50%, #6366F1 100%)'
                  : 'linear-gradient(135deg, #0EA5A8 0%, #3B82F6 50%, #6366F1 100%)',
                boxShadow: '0 4px 14px rgba(14, 165, 168, 0.35)',
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="12" cy="12" r="3.2" fill="#FFFFFF" />
                <circle cx="7" cy="8" r="1.8" fill="#FFFFFF" />
                <circle cx="17" cy="8" r="1.8" fill="#FFFFFF" />
                <circle cx="16" cy="16" r="1.8" fill="#FFFFFF" />
                <circle cx="8" cy="16" r="1.8" fill="#FFFFFF" />
                <line x1="12" y1="12" x2="7" y2="8" stroke="#FFFFFF" strokeWidth="1.5" />
                <line x1="12" y1="12" x2="17" y2="8" stroke="#FFFFFF" strokeWidth="1.5" />
                <line x1="12" y1="12" x2="16" y2="16" stroke="#FFFFFF" strokeWidth="1.5" />
                <line x1="12" y1="12" x2="8" y2="16" stroke="#FFFFFF" strokeWidth="1.5" />
              </svg>
            </div>

            <div>
              <div
                className="font-black text-lg leading-none tracking-tight flex items-center gap-1"
                style={{ color: 'var(--c-text)' }}
              >
                {brandTitle}
                <span style={{ color: 'var(--c-accent)' }}> {brandAccent}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse ml-0.5" />
              </div>
              <div
                className="text-[11px] leading-none mt-1 font-semibold tracking-wide uppercase hidden xl:block"
                style={{ color: 'var(--c-text-3)' }}
              >
                {brandSubtitle}
              </div>
            </div>
          </a>

          {/* CENTER — Navigation */}
          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            <a
              href="/"
              onClick={handleHomeClick}
              className={`nav-link !px-3 !py-2 !text-[13.5px] whitespace-nowrap ${isActive('/') ? 'active' : ''}`}
            >
              Home
            </a>

            <Link
              to="/cloud-computing"
              className={`nav-link !px-3 !py-2 !text-[13.5px] whitespace-nowrap ${isActive('/cloud-computing') ? 'active' : ''}`}
            >
              CloudComputing
            </Link>

            {/* Subjects Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setSubjectsOpen(true)}
              onMouseLeave={() => setSubjectsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setSubjectsOpen(v => !v)}
                className={`nav-link !px-3 !py-2 !text-[13.5px] whitespace-nowrap flex items-center gap-1 cursor-pointer border-none bg-transparent ${
                  isSubjectsActive ? 'active' : ''
                }`}
                aria-expanded={subjectsOpen}
                aria-haspopup="menu"
              >
                <span>Subjects</span>
                <ChevronDown
                  size={14}
                  style={{
                    transform: subjectsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 160ms ease',
                  }}
                />
              </button>

              {subjectsOpen && (
                <div
                  role="menu"
                  className="dropdown-enter absolute left-0 top-full pt-1.5 w-64 z-50"
                >
                  <div
                    className="rounded-2xl border p-2 shadow-xl"
                    style={{
                      background: 'var(--c-surface)',
                      borderColor: 'var(--c-border)',
                      boxShadow: 'var(--shadow-xl)',
                    }}
                  >
                    <div
                      className="px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-wider"
                      style={{ color: 'var(--c-text-3)' }}
                    >
                      Select Subject
                    </div>

                    <Link
                      to="/data-science"
                      role="menuitem"
                      onClick={() => setSubjectsOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl transition-all"
                      style={{
                        background: isDataScienceRoute ? 'var(--c-accent-dim)' : 'transparent',
                        textDecoration: 'none',
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: 'rgba(14,165,168,0.14)',
                          color: '#0EA5A8',
                        }}
                      >
                        <Database size={17} />
                      </div>
                      <div className="min-w-0">
                        <div
                          className="text-sm font-bold leading-tight"
                          style={{ color: isDataScienceRoute ? 'var(--c-accent)' : 'var(--c-text)' }}
                        >
                          DataScience
                        </div>
                        <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--c-text-3)' }}>
                          Experiments &amp; Modules
                        </div>
                      </div>
                    </Link>

                    <Link
                      to="/cloud-computing"
                      role="menuitem"
                      onClick={() => setSubjectsOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-xl transition-all mt-1"
                      style={{
                        background: isCloudComputingRoute ? 'rgba(59,130,246,0.12)' : 'transparent',
                        textDecoration: 'none',
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: 'rgba(59,130,246,0.14)',
                          color: '#3B82F6',
                        }}
                      >
                        <Cloud size={17} />
                      </div>
                      <div className="min-w-0">
                        <div
                          className="text-sm font-bold leading-tight"
                          style={{ color: isCloudComputingRoute ? '#3B82F6' : 'var(--c-text)' }}
                        >
                          CloudComputing
                        </div>
                        <div className="text-[11.5px] mt-0.5" style={{ color: 'var(--c-text-3)' }}>
                          Experiments &amp; Modules
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/hackathon"
              className={`nav-link !px-3 !py-2 !text-[13.5px] whitespace-nowrap ${isActive('/hackathon') ? 'active' : ''}`}
            >
              Hackathon
            </Link>

            <Link
              to="/projects"
              className={`nav-link !px-3 !py-2 !text-[13.5px] whitespace-nowrap ${isActive('/projects') ? 'active' : ''}`}
            >
              Projects
            </Link>

            <Link
              to="/skill-learn"
              className={`nav-link !px-3 !py-2 !text-[13.5px] whitespace-nowrap ${isActive('/skill-learn') ? 'active' : ''}`}
            >
              SkillLearn
            </Link>

            <Link
              to="/career"
              className={`nav-link !px-3 !py-2 !text-[13.5px] whitespace-nowrap ${isActive('/career') ? 'active' : ''}`}
            >
              Career
            </Link>
          </nav>

          {/* RIGHT — Theme toggle + Profile */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              <span className="theme-toggle-thumb">
                {isDark ? '🌙' : '☀️'}
              </span>
            </button>

            <button
              onClick={onEditProfile}
              className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-all cursor-pointer"
              style={{
                background: 'var(--c-surface-alt)',
                borderColor: 'var(--c-border)',
              }}
              aria-label="Edit student profile"
            >
              <div
                className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center"
                style={{ background: 'var(--c-surface-2)' }}
              >
                {profile.photo ? (
                  <img
                    src={profile.photo}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={14} style={{ color: 'var(--c-text-3)' }} />
                )}
              </div>
              <div className="text-left hidden xl:block">
                <div
                  className="text-xs font-semibold leading-none"
                  style={{ color: 'var(--c-text)' }}
                >
                  {profile.name || 'Student'}
                </div>
                <div
                  className="text-xs leading-none mt-0.5"
                  style={{ color: 'var(--c-text-3)' }}
                >
                  {profile.rollNo || 'Roll No.'}
                </div>
              </div>
            </button>

            <button
              onClick={onEditProfile}
              className="sm:hidden w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center border"
              style={{
                background: 'var(--c-surface-alt)',
                borderColor: 'var(--c-border)',
              }}
              aria-label="Edit profile"
            >
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={16} style={{ color: 'var(--c-text-3)' }} />
              )}
            </button>

            <button
              className="lg:hidden btn-ghost px-2 py-2"
              onClick={() => setMobileMenuOpen(v => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav
            className="lg:hidden pb-3 pt-2 border-t space-y-1"
            style={{ borderColor: 'var(--c-border)' }}
            aria-label="Mobile navigation"
          >
            <a
              href="/"
              onClick={handleHomeClick}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all nav-link ${
                isActive('/') ? 'active' : ''
              }`}
              style={{ display: 'block' }}
            >
              Home
            </a>

            <Link
              to="/cloud-computing"
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all nav-link ${
                isActive('/cloud-computing') ? 'active' : ''
              }`}
              style={{ display: 'block' }}
            >
              CloudComputing
            </Link>

            {/* Mobile Subjects Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileSubjectsOpen(v => !v)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all nav-link border-none bg-transparent cursor-pointer ${
                  isSubjectsActive ? 'active' : ''
                }`}
              >
                <span>Subjects</span>
                <ChevronDown
                  size={15}
                  style={{
                    transform: mobileSubjectsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 160ms ease',
                  }}
                />
              </button>
              {mobileSubjectsOpen && (
                <div className="pl-4 mt-1 space-y-1">
                  <Link
                    to="/data-science"
                    className={`flex items-center gap-2.5 px-4 py-2 rounded-lg text-sm font-medium nav-link ${
                      isDataScienceRoute ? 'active' : ''
                    }`}
                  >
                    <Database size={15} />
                    DataScience
                  </Link>
                  <Link
                    to="/cloud-computing"
                    className={`flex items-center gap-2.5 px-4 py-2 rounded-lg text-sm font-medium nav-link ${
                      isCloudComputingRoute ? 'active' : ''
                    }`}
                  >
                    <Cloud size={15} />
                    CloudComputing
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/hackathon"
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all nav-link ${
                isActive('/hackathon') ? 'active' : ''
              }`}
              style={{ display: 'block' }}
            >
              Hackathon
            </Link>

            <Link
              to="/projects"
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all nav-link ${
                isActive('/projects') ? 'active' : ''
              }`}
              style={{ display: 'block' }}
            >
              Projects
            </Link>

            <Link
              to="/skill-learn"
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all nav-link ${
                isActive('/skill-learn') ? 'active' : ''
              }`}
              style={{ display: 'block' }}
            >
              SkillLearn
            </Link>

            <Link
              to="/career"
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all nav-link ${
                isActive('/career') ? 'active' : ''
              }`}
              style={{ display: 'block' }}
            >
              Career
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
