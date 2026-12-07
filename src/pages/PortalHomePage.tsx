import React from 'react';
import { Link } from 'react-router-dom';
import {
  Database,
  Cloud,
  Trophy,
  FolderGit2,
  Sparkles,
  Briefcase,
  ArrowRight,
  BookOpen,
  FlaskConical,
  GraduationCap,
} from 'lucide-react';
import type { StudentProfile } from '../types/student';
import StudentProfileCard from '../components/StudentProfileCard';

interface PortalHomePageProps {
  profile: StudentProfile;
  dsStats: { total: number; subTotal: number; completedPercent: number };
  ccStats: { total: number; subTotal: number; completedPercent: number };
  dsModulesCount: number;
  ccModulesCount: number;
  onEditProfile: () => void;
  onViewIdCard: () => void;
}

export default function PortalHomePage({
  profile,
  dsStats,
  ccStats,
  dsModulesCount,
  ccModulesCount,
  onEditProfile,
  onViewIdCard,
}: PortalHomePageProps) {
  const pillars = [
    {
      title: 'Hackathon',
      description: 'Explore problem statements, team sprints, prototypes, and competition tracks.',
      to: '/hackathon',
      icon: <Trophy size={20} />,
      color: '#F59E0B',
      badge: 'Competitions',
    },
    {
      title: 'Projects',
      description: 'Browse full-stack, data science, and web engineering projects with live demos.',
      to: '/projects',
      icon: <FolderGit2 size={20} />,
      color: '#6366F1',
      badge: 'Portfolio',
    },
    {
      title: 'SkillLearn',
      description: 'Structured learning roadmaps, hands-on coding practice, and technical skill tracks.',
      to: '/skill-learn',
      icon: <Sparkles size={20} />,
      color: '#0EA5A8',
      badge: 'Upskilling',
    },
    {
      title: 'Career',
      description: 'Placement preparation, role roadmaps, interview checklists, and certifications.',
      to: '/career',
      icon: <Briefcase size={20} />,
      color: '#10B981',
      badge: 'Placements',
    },
  ];

  return (
    <div className="page-enter">
      {/* HERO SECTION */}
      <section
        aria-labelledby="portal-hero-heading"
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: '56px 0 48px',
          background: 'var(--c-bg)',
        }}
      >
        {/* Background blobs */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(14,165,168,0.06) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 360,
            height: 360,
            borderRadius: '50%',
            pointerEvents: 'none',
            background: 'radial-gradient(circle, rgba(14,165,168,0.10) 0%, transparent 70%)',
            filter: 'blur(48px)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: -60,
            left: -60,
            width: 280,
            height: 280,
            borderRadius: '50%',
            pointerEvents: 'none',
            background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />

        <div className="container-max" style={{ position: 'relative' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0,1fr) 390px',
              gap: 48,
              alignItems: 'start',
            }}
            className="hero-grid"
          >
            {/* LEFT */}
            <div style={{ minWidth: 0 }}>
              <div className="section-label" style={{ marginBottom: 14 }}>
                Mohan Babu University · Academic Hub
              </div>

              <h1
                id="portal-hero-heading"
                style={{
                  fontSize: 'clamp(28px, 3.5vw, 46px)',
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color: 'var(--c-text)',
                  marginBottom: 18,
                }}
              >
                Learn, Build &amp;{' '}
                <span className="gradient-text">Innovate</span>
                <br />
                Across Subjects
              </h1>

              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.7,
                  color: 'var(--c-text-2)',
                  maxWidth: 480,
                  marginBottom: 28,
                }}
              >
                Access complete Data Science and Cloud Computing laboratories, curriculum modules,
                interactive coding tools, hackathons, projects, and career preparation in one unified workspace.
              </p>

              {/* CTA Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                <Link
                  to="/data-science"
                  className="btn-primary"
                  style={{ textDecoration: 'none' }}
                >
                  <Database size={16} />
                  Open DataScience
                </Link>

                <Link
                  to="/cloud-computing"
                  className="btn-secondary"
                  style={{ textDecoration: 'none' }}
                >
                  <Cloud size={16} style={{ color: '#3B82F6' }} />
                  Open CloudComputing
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Quick stats */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: 36, flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1, color: 'var(--c-accent)' }}>
                    02
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 500, marginTop: 4, color: 'var(--c-text-3)' }}>
                    Subjects
                  </div>
                </div>
                <div style={{ width: 1, height: 32, background: 'var(--c-border)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1, color: 'var(--c-accent)' }}>
                    {String(dsStats.total + ccStats.total).padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 500, marginTop: 4, color: 'var(--c-text-3)' }}>
                    Experiments
                  </div>
                </div>
                <div style={{ width: 1, height: 32, background: 'var(--c-border)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1, color: 'var(--c-accent)' }}>
                    {String(dsModulesCount + ccModulesCount).padStart(2, '0')}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 500, marginTop: 4, color: 'var(--c-text-3)' }}>
                    Modules
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT – Student Profile Card */}
            <div className="float-anim hero-card-col" style={{ width: 390, flexShrink: 0 }}>
              <StudentProfileCard
                profile={profile}
                onEdit={onEditProfile}
                onViewIdCard={onViewIdCard}
              />
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 1023px) {
            .hero-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
            .hero-card-col {
              width: 100% !important;
              max-width: 410px !important;
              margin: 0 auto !important;
            }
          }
        `}</style>
      </section>

      {/* MAIN CONTENT */}
      <main className="container-max pb-20 pt-4">
        {/* SUBJECTS SECTION */}
        <section aria-labelledby="subjects-heading" className="mb-16">
          <div className="mb-7">
            <div className="section-label mb-2">Subjects</div>
            <h2
              id="subjects-heading"
              className="text-2xl md:text-[26px] font-extrabold mb-1.5 leading-tight tracking-tight"
              style={{ color: 'var(--c-text)' }}
            >
              Core Laboratory Subjects
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
              Choose a subject to access its experiments, curriculum modules, PDF handouts, and tools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* DataScience Subject Card */}
            <article className="card overflow-hidden flex flex-col h-full">
              <div
                style={{
                  height: 4,
                  width: '100%',
                  background: 'linear-gradient(90deg, #0EA5A8 0%, #38BDF8 100%)',
                }}
              />
              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: 'rgba(14,165,168,0.14)',
                          color: '#0EA5A8',
                          border: '1px solid rgba(14,165,168,0.28)',
                        }}
                      >
                        <Database size={22} />
                      </div>
                      <div className="min-w-0">
                        <div
                          className="text-[11px] font-extrabold uppercase tracking-wider mb-0.5"
                          style={{ color: '#0EA5A8' }}
                        >
                          Subject 01 · 22DS102006
                        </div>
                        <h3 className="text-xl font-extrabold leading-tight" style={{ color: 'var(--c-text)' }}>
                          DataScience
                        </h3>
                      </div>
                    </div>
                    <span className="chip flex-shrink-0">
                      <GraduationCap size={12} />
                      Active Lab
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--c-text-2)' }}>
                    Complete Data Science Laboratory with {dsStats.total} interactive Python experiments and{' '}
                    {dsModulesCount} academic curriculum modules with official PDF notes.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 mb-6">
                    <Link
                      to="/data-science"
                      className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all hover:opacity-85"
                      style={{
                        background: 'var(--c-surface-alt)',
                        borderColor: 'var(--c-border)',
                        color: 'var(--c-text-2)',
                      }}
                    >
                      <FlaskConical size={13} style={{ color: '#0EA5A8' }} />
                      <span>{dsStats.total} Experiments</span>
                    </Link>
                    <Link
                      to="/data-science/modules"
                      className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all hover:opacity-85"
                      style={{
                        background: 'var(--c-surface-alt)',
                        borderColor: 'var(--c-border)',
                        color: 'var(--c-text-2)',
                      }}
                    >
                      <BookOpen size={13} style={{ color: '#0EA5A8' }} />
                      <span>{dsModulesCount} Modules</span>
                    </Link>
                  </div>
                </div>

                <Link
                  to="/data-science"
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-95"
                  style={{
                    background: 'linear-gradient(135deg, #0EA5A8 0%, #0D9488 100%)',
                    boxShadow: '0 4px 16px rgba(14,165,168,0.28)',
                    textDecoration: 'none',
                  }}
                >
                  <span>Enter DataScience Lab</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>

            {/* CloudComputing Subject Card */}
            <article className="card overflow-hidden flex flex-col h-full">
              <div
                style={{
                  height: 4,
                  width: '100%',
                  background: 'linear-gradient(90deg, #3B82F6 0%, #6366F1 100%)',
                }}
              />
              <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: 'rgba(59,130,246,0.14)',
                          color: '#3B82F6',
                          border: '1px solid rgba(59,130,246,0.28)',
                        }}
                      >
                        <Cloud size={22} />
                      </div>
                      <div className="min-w-0">
                        <div
                          className="text-[11px] font-extrabold uppercase tracking-wider mb-0.5"
                          style={{ color: '#3B82F6' }}
                        >
                          Subject 02 · Cloud Lab
                        </div>
                        <h3 className="text-xl font-extrabold leading-tight" style={{ color: 'var(--c-text)' }}>
                          CloudComputing
                        </h3>
                      </div>
                    </div>
                    <span className="chip flex-shrink-0">
                      <Cloud size={12} />
                      Lab Portal
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--c-text-2)' }}>
                    Cloud Computing Laboratory structured in the exact same format for virtualization,
                    cloud deployment experiments, and syllabus modules.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 mb-6">
                    <Link
                      to="/cloud-computing"
                      className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all hover:opacity-85"
                      style={{
                        background: 'var(--c-surface-alt)',
                        borderColor: 'var(--c-border)',
                        color: 'var(--c-text-2)',
                      }}
                    >
                      <FlaskConical size={13} style={{ color: '#3B82F6' }} />
                      <span>{ccStats.total} Experiments</span>
                    </Link>
                    <Link
                      to="/cloud-computing/modules"
                      className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all hover:opacity-85"
                      style={{
                        background: 'var(--c-surface-alt)',
                        borderColor: 'var(--c-border)',
                        color: 'var(--c-text-2)',
                      }}
                    >
                      <BookOpen size={13} style={{ color: '#3B82F6' }} />
                      <span>{ccModulesCount} Modules</span>
                    </Link>
                  </div>
                </div>

                <Link
                  to="/cloud-computing"
                  className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-95"
                  style={{
                    background: 'linear-gradient(135deg, #3B82F6 0%, #6366F1 100%)',
                    boxShadow: '0 4px 16px rgba(59,130,246,0.28)',
                    textDecoration: 'none',
                  }}
                >
                  <span>Enter CloudComputing Lab</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          </div>
        </section>

        {/* PLATFORM PILLARS */}
        <section aria-labelledby="explore-heading">
          <div className="mb-7">
            <div className="section-label mb-2">Explore Portal</div>
            <h2
              id="explore-heading"
              className="text-2xl md:text-[26px] font-extrabold mb-1.5 leading-tight tracking-tight"
              style={{ color: 'var(--c-text)' }}
            >
              Hackathon, Projects, SkillLearn &amp; Career
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
              Go beyond coursework with competitions, real-world builds, upskilling tracks, and career prep.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {pillars.map(item => (
              <Link
                key={item.title}
                to={item.to}
                className="card overflow-hidden flex flex-col h-full group"
                style={{ textDecoration: 'none' }}
              >
                <div
                  style={{
                    height: 3,
                    width: '100%',
                    background: item.color,
                  }}
                />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${item.color}18`,
                          color: item.color,
                          border: `1px solid ${item.color}30`,
                        }}
                      >
                        {item.icon}
                      </div>
                      <span
                        className="text-[11px] font-bold px-3 py-1 rounded-full"
                        style={{
                          background: `${item.color}16`,
                          color: item.color,
                        }}
                      >
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-base mb-2" style={{ color: 'var(--c-text)' }}>
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed mb-5" style={{ color: 'var(--c-text-2)' }}>
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="pt-3.5 border-t flex items-center justify-between text-xs font-bold"
                    style={{ borderColor: 'var(--c-border)', color: item.color }}
                  >
                    <span>Explore {item.title}</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
