import React, { useState } from 'react';
import { Briefcase, Award, FileCheck2, Compass, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface CareerRole {
  id: string;
  title: string;
  domain: string;
  demand: string;
  description: string;
  coreSkills: string[];
  certifications: string[];
  color: string;
}

const careerRoles: CareerRole[] = [
  {
    id: 'data-scientist',
    title: 'Data Scientist / ML Engineer',
    domain: 'Data Science & AI',
    demand: 'High Growth',
    description:
      'Design statistical models, feature engineering pipelines, and production machine learning systems to solve business problems.',
    coreSkills: ['Python', 'SQL', 'Pandas & Scikit-learn', 'Statistics', 'Deep Learning'],
    certifications: ['Google Data Analytics', 'AWS Machine Learning Specialty'],
    color: '#0EA5A8',
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud & DevOps Engineer',
    domain: 'Cloud Computing',
    demand: 'High Demand',
    description:
      'Architect scalable cloud infrastructure, manage IAM & networking, automate CI/CD pipelines, and orchestrate containers.',
    coreSkills: ['AWS / Azure / GCP', 'Docker & Kubernetes', 'Terraform', 'Linux', 'Networking'],
    certifications: ['AWS Solutions Architect Associate', 'Microsoft Azure Fundamentals'],
    color: '#3B82F6',
  },
  {
    id: 'data-engineer',
    title: 'Big Data & Cloud Data Engineer',
    domain: 'Data + Cloud Hybrid',
    demand: 'Fast Growing',
    description:
      'Build distributed ETL pipelines, data lakes, and real-time streaming infrastructure bridging Data Science and Cloud.',
    coreSkills: ['PySpark', 'SQL', 'Cloud Data Warehouses', 'Airflow', 'Python'],
    certifications: ['GCP Professional Data Engineer', 'Databricks Data Engineer'],
    color: '#6366F1',
  },
];

const initialChecklist = [
  { id: 'resume', label: 'ATS-friendly single-page technical resume updated with lab projects', done: true },
  { id: 'github', label: 'GitHub repositories documented with clear READMEs & live demos', done: true },
  { id: 'ds-labs', label: 'Complete all 10 Data Science practical experiments & module assessments', done: false },
  { id: 'cloud-labs', label: 'Complete Cloud Computing deployment labs & architecture diagrams', done: false },
  { id: 'mock-interview', label: 'Practice SQL, Python DSA, and system design mock interviews', done: false },
];

export default function CareerPage() {
  const [checklist, setChecklist] = useState(initialChecklist);

  const toggleItem = (id: string) => {
    setChecklist(prev =>
      prev.map(item => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const completedCount = checklist.filter(i => i.done).length;

  return (
    <main className="page-enter pb-20">
      {/* Hero */}
      <section
        className="py-12 md:py-16 border-b"
        style={{
          borderColor: 'var(--c-border)',
          background: 'linear-gradient(180deg, var(--c-surface) 0%, var(--c-bg) 100%)',
        }}
      >
        <div className="container-max">
          <div className="max-w-3xl">
            <div className="section-label mb-3">Placement &amp; Growth</div>
            <h1
              className="font-black mb-4"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: 'var(--c-text)' }}
            >
              <span className="gradient-text">Career</span> Roadmaps &amp; Readiness
            </h1>
            <p className="text-base leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
              Explore target industry roles across Data Science and Cloud Computing, recommended
              certifications, and your interactive placement readiness checklist.
            </p>
          </div>
        </div>
      </section>

      <section className="container-max pt-10 space-y-12">
        {/* Target Roles */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <Compass size={18} style={{ color: 'var(--c-accent)' }} />
            <h2 className="text-xl font-bold" style={{ color: 'var(--c-text)' }}>
              Target Career Tracks
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {careerRoles.map(role => (
              <article
                key={role.id}
                className="card overflow-hidden flex flex-col h-full"
              >
                <div style={{ height: 4, width: '100%', background: role.color }} />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ background: `${role.color}18`, color: role.color }}
                      >
                        <Briefcase size={20} />
                      </div>
                      <span
                        className="text-[11px] font-bold px-3 py-1 rounded-full"
                        style={{ background: `${role.color}14`, color: role.color }}
                      >
                        {role.demand}
                      </span>
                    </div>

                    <div className="text-xs font-semibold mb-1" style={{ color: role.color }}>
                      {role.domain}
                    </div>
                    <h3 className="text-lg font-extrabold mb-2" style={{ color: 'var(--c-text)' }}>
                      {role.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--c-text-2)' }}>
                      {role.description}
                    </p>

                    <div className="mb-4">
                      <div
                        className="text-[11px] font-bold uppercase tracking-wider mb-2"
                        style={{ color: 'var(--c-text-3)' }}
                      >
                        Core Skills
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {role.coreSkills.map(skill => (
                          <span key={skill} className="topic-tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t" style={{ borderColor: 'var(--c-border)' }}>
                    <div
                      className="text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5"
                      style={{ color: 'var(--c-text-3)' }}
                    >
                      <Award size={12} style={{ color: role.color }} />
                      Recommended Certifications
                    </div>
                    <ul className="space-y-1">
                      {role.certifications.map(cert => (
                        <li
                          key={cert}
                          className="text-xs flex items-center gap-1.5"
                          style={{ color: 'var(--c-text-2)' }}
                        >
                          <ArrowUpRight size={12} style={{ color: role.color }} />
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Placement Readiness Checklist */}
        <div
          className="rounded-2xl border p-6 md:p-8"
          style={{
            background: 'var(--c-surface)',
            borderColor: 'var(--c-border)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--c-accent-dim)', color: 'var(--c-accent)' }}
              >
                <FileCheck2 size={20} />
              </div>
              <div>
                <h2 className="text-lg font-extrabold" style={{ color: 'var(--c-text)' }}>
                  Placement Readiness Checklist
                </h2>
                <p className="text-xs" style={{ color: 'var(--c-text-3)' }}>
                  Track your interview, portfolio, and lab completion milestones
                </p>
              </div>
            </div>
            <span
              className="text-xs font-bold px-3.5 py-1.5 rounded-full"
              style={{ background: 'var(--c-accent-dim)', color: 'var(--c-accent)' }}
            >
              {completedCount} / {checklist.length} Completed
            </span>
          </div>

          <div className="space-y-2.5">
            {checklist.map(item => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer"
                style={{
                  background: item.done ? 'var(--c-accent-dim)' : 'var(--c-surface-alt)',
                  borderColor: item.done ? 'rgba(14,165,168,0.35)' : 'var(--c-border)',
                }}
              >
                <CheckCircle2
                  size={18}
                  style={{
                    color: item.done ? 'var(--c-accent)' : 'var(--c-text-3)',
                    flexShrink: 0,
                  }}
                />
                <span
                  className="text-sm font-medium"
                  style={{
                    color: item.done ? 'var(--c-text)' : 'var(--c-text-2)',
                    textDecoration: item.done ? 'line-through' : 'none',
                    opacity: item.done ? 0.85 : 1,
                  }}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
