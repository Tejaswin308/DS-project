import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FlaskConical, BookOpen, Database, Cloud } from 'lucide-react';
import { SUBJECT_CONFIGS } from '../data/cloudComputingData';

interface SubjectSubNavProps {
  subject: 'data-science' | 'cloud-computing';
}

export default function SubjectSubNav({ subject }: SubjectSubNavProps) {
  const location = useLocation();
  const config = SUBJECT_CONFIGS[subject];
  const base = config.basePath;

  const isOverviewOrExp =
    location.pathname === base ||
    location.pathname === `${base}/experiments` ||
    location.pathname.startsWith(`${base}/experiment`) ||
    (subject === 'data-science' &&
      (location.pathname === '/experiments' || location.pathname.startsWith('/experiment')));

  const isModules =
    location.pathname === `${base}/modules` ||
    (subject === 'data-science' && location.pathname === '/modules');

  const tabs = [
    { label: 'Experiments', to: base, active: isOverviewOrExp, icon: <FlaskConical size={14} /> },
    { label: 'Modules', to: `${base}/modules`, active: isModules, icon: <BookOpen size={14} /> },
  ];

  const otherSubject = subject === 'data-science' ? 'cloud-computing' : 'data-science';
  const otherConfig = SUBJECT_CONFIGS[otherSubject];

  return (
    <div
      className="border-b"
      style={{
        background: 'var(--c-surface)',
        borderColor: 'var(--c-border)',
      }}
    >
      <div className="container-max py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Subject identity + sub-tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 pr-2 sm:border-r" style={{ borderColor: 'var(--c-border)' }}>
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{
                background: `${config.accentColor}1A`,
                color: config.accentColor,
              }}
            >
              {subject === 'data-science' ? <Database size={14} /> : <Cloud size={14} />}
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--c-text)' }}>
              {config.name}
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-1" aria-label={`${config.name} sections`}>
            {tabs.map(tab => (
              <Link
                key={tab.label}
                to={tab.to}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                style={{
                  background: tab.active ? `${config.accentColor}18` : 'transparent',
                  color: tab.active ? config.accentColor : 'var(--c-text-2)',
                  border: tab.active ? `1px solid ${config.accentColor}35` : '1px solid transparent',
                  textDecoration: 'none',
                }}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Quick subject switch */}
        <Link
          to={otherConfig.basePath}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
          style={{
            background: 'var(--c-surface-alt)',
            borderColor: 'var(--c-border)',
            color: 'var(--c-text-2)',
            textDecoration: 'none',
          }}
        >
          {otherSubject === 'cloud-computing' ? <Cloud size={13} /> : <Database size={13} />}
          <span>Switch to {otherConfig.name}</span>
        </Link>
      </div>
    </div>
  );
}
