import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Code2, Database, Cloud, Terminal, CheckCircle2, ArrowRight } from 'lucide-react';

interface SkillTrack {
  id: string;
  title: string;
  category: 'Data Science' | 'Cloud Computing' | 'Core Coding';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  modulesCount: number;
  description: string;
  skills: string[];
  linkTo: string;
  color: string;
  icon: React.ReactNode;
}

const skillTracks: SkillTrack[] = [
  {
    id: 'python-ds',
    title: 'Python for Data Science & Analytics',
    category: 'Data Science',
    level: 'Beginner',
    modulesCount: 6,
    description:
      'Master NumPy arrays, Pandas DataFrames, exploratory analysis, and statistical visualization from scratch.',
    skills: ['Python 3', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    linkTo: '/data-science',
    color: '#0EA5A8',
    icon: <Database size={20} />,
  },
  {
    id: 'ml-modeling',
    title: 'Applied Machine Learning & Modeling',
    category: 'Data Science',
    level: 'Intermediate',
    modulesCount: 5,
    description:
      'Build regression, classification, clustering, and dimensionality reduction pipelines with Scikit-learn.',
    skills: ['Scikit-learn', 'Decision Trees', 'SVM', 'K-Means', 'SVD'],
    linkTo: '/data-science/modules',
    color: '#6366F1',
    icon: <Sparkles size={20} />,
  },
  {
    id: 'cloud-foundations',
    title: 'Cloud Computing & Virtualization Track',
    category: 'Cloud Computing',
    level: 'Beginner',
    modulesCount: 5,
    description:
      'Understand IaaS/PaaS/SaaS service models, hypervisors, virtual networking, and cloud storage architectures.',
    skills: ['Cloud Models', 'Virtualization', 'IAM', 'Object Storage', 'VPC'],
    linkTo: '/cloud-computing',
    color: '#3B82F6',
    icon: <Cloud size={20} />,
  },
  {
    id: 'devops-containers',
    title: 'Containers, Linux & Cloud Deployment',
    category: 'Cloud Computing',
    level: 'Intermediate',
    modulesCount: 4,
    description:
      'Learn shell scripting, Docker containerization, Kubernetes basics, and automated cloud deployment workflows.',
    skills: ['Linux CLI', 'Docker', 'Kubernetes', 'CI/CD', 'REST APIs'],
    linkTo: '/cloud-computing/modules',
    color: '#0891B2',
    icon: <Terminal size={20} />,
  },
  {
    id: 'dsa-problem-solving',
    title: 'DSA & Coding Interview Practice',
    category: 'Core Coding',
    level: 'Intermediate',
    modulesCount: 8,
    description:
      'Sharpen algorithmic thinking with arrays, trees, graphs, dynamic programming, and SQL query practice.',
    skills: ['Algorithms', 'Data Structures', 'SQL', 'Complexity Analysis'],
    linkTo: '/career',
    color: '#F59E0B',
    icon: <Code2 size={20} />,
  },
];

export default function SkillLearnPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Data Science' | 'Cloud Computing' | 'Core Coding'>('All');

  const filtered = skillTracks.filter(
    t => selectedCategory === 'All' || t.category === selectedCategory
  );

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
            <div className="section-label mb-3">Guided Upskilling</div>
            <h1
              className="font-black mb-4"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: 'var(--c-text)' }}
            >
              <span className="gradient-text">SkillLearn</span> Paths &amp; Practice
            </h1>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--c-text-2)' }}>
              Step-by-step learning tracks combining Data Science, Cloud Computing, and core software
              engineering skills with practical lab exercises.
            </p>

            <div className="flex flex-wrap gap-2">
              {(['All', 'Data Science', 'Cloud Computing', 'Core Coding'] as const).map(cat => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer"
                    style={{
                      background: active ? 'var(--c-accent)' : 'var(--c-surface)',
                      color: active ? '#fff' : 'var(--c-text-2)',
                      borderColor: active ? 'var(--c-accent)' : 'var(--c-border)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Tracks Grid */}
      <section className="container-max pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map(track => (
            <article
              key={track.id}
              className="card overflow-hidden flex flex-col h-full"
            >
              <div style={{ height: 4, width: '100%', background: track.color }} />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: `${track.color}18`, color: track.color }}
                    >
                      {track.icon}
                    </div>
                    <span
                      className="text-[11px] font-bold px-3 py-1 rounded-full"
                      style={{ background: `${track.color}14`, color: track.color }}
                    >
                      {track.level}
                    </span>
                  </div>

                  <div className="text-xs font-semibold mb-1" style={{ color: track.color }}>
                    {track.category} · {track.modulesCount} Units
                  </div>
                  <h2 className="text-lg font-extrabold mb-2" style={{ color: 'var(--c-text)' }}>
                    {track.title}
                  </h2>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--c-text-2)' }}>
                    {track.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {track.skills.map(skill => (
                      <span key={skill} className="topic-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={track.linkTo}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold border transition-all"
                  style={{
                    background: 'var(--c-surface-alt)',
                    borderColor: 'var(--c-border)',
                    color: track.color,
                    textDecoration: 'none',
                  }}
                >
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={14} />
                    Open Learning Track
                  </span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
