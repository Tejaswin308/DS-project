import React, { useState } from 'react';
import { Trophy, Calendar, Users, Rocket, Cpu, Cloud, Sparkles, ArrowRight } from 'lucide-react';

interface HackathonItem {
  id: string;
  title: string;
  theme: string;
  status: 'Upcoming' | 'Open' | 'Completed';
  duration: string;
  teamSize: string;
  description: string;
  tracks: string[];
  color: string;
}

const hackathons: HackathonItem[] = [
  {
    id: 'hack-ai-ds',
    title: 'MBU Data & AI Innovation Sprint',
    theme: 'Applied Machine Learning & Analytics',
    status: 'Open',
    duration: '24 Hours',
    teamSize: '2–4 Members',
    description:
      'Build data-driven solutions for healthcare, smart campus automation, or predictive analytics using Python and ML pipelines.',
    tracks: ['Predictive ML', 'NLP & GenAI', 'Data Visualization'],
    color: '#0EA5A8',
  },
  {
    id: 'hack-cloud-native',
    title: 'Cloud Native Architecture Challenge',
    theme: 'Scalable Cloud & Serverless Systems',
    status: 'Upcoming',
    duration: '36 Hours',
    teamSize: '2–4 Members',
    description:
      'Design resilient microservices, containerized deployments, and automated CI/CD workflows for high-availability applications.',
    tracks: ['Containers & K8s', 'Serverless APIs', 'Cloud Security'],
    color: '#3B82F6',
  },
  {
    id: 'hack-smart-campus',
    title: 'Smart Campus Full-Stack Hack',
    theme: 'Student Productivity & Civic Tech',
    status: 'Completed',
    duration: '24 Hours',
    teamSize: '3–4 Members',
    description:
      'Rapid prototyping sprint focused on building accessible student portals, attendance utilities, and real-time campus dashboards.',
    tracks: ['Web Apps', 'Database Systems', 'UI/UX'],
    color: '#6366F1',
  },
];

export default function HackathonPage() {
  const [filter, setFilter] = useState<'All' | 'Open' | 'Upcoming' | 'Completed'>('All');

  const filtered = hackathons.filter(h => filter === 'All' || h.status === filter);

  return (
    <main className="page-enter pb-20">
      {/* Hero */}
      <section
        className="py-12 md:py-16 border-b relative overflow-hidden"
        style={{
          borderColor: 'var(--c-border)',
          background: 'linear-gradient(180deg, var(--c-surface) 0%, var(--c-bg) 100%)',
        }}
      >
        <div className="container-max relative">
          <div className="max-w-3xl">
            <div className="section-label mb-3">Competitions &amp; Sprints</div>
            <h1
              className="font-black mb-4"
              style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: 'var(--c-text)' }}
            >
              Campus <span className="gradient-text">Hackathons</span> &amp; Challenges
            </h1>
            <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--c-text-2)' }}>
              Collaborate with peers, solve real-world engineering problems under time constraints,
              and showcase Data Science and Cloud Computing prototypes.
            </p>

            <div className="flex flex-wrap gap-3">
              {(['All', 'Open', 'Upcoming', 'Completed'] as const).map(status => {
                const active = filter === status;
                return (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer"
                    style={{
                      background: active ? 'var(--c-accent)' : 'var(--c-surface)',
                      color: active ? '#fff' : 'var(--c-text-2)',
                      borderColor: active ? 'var(--c-accent)' : 'var(--c-border)',
                    }}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="container-max pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map(item => (
            <article
              key={item.id}
              className="card overflow-hidden flex flex-col h-full"
            >
              <div style={{ height: 4, width: '100%', background: item.color }} />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ background: `${item.color}18`, color: item.color }}
                    >
                      <Trophy size={20} />
                    </div>
                    <span
                      className="text-[11px] font-bold px-3 py-1 rounded-full"
                      style={{ background: `${item.color}18`, color: item.color }}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="text-xs font-semibold mb-1" style={{ color: item.color }}>
                    {item.theme}
                  </div>
                  <h2 className="text-lg font-extrabold mb-2" style={{ color: 'var(--c-text)' }}>
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--c-text-2)' }}>
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {item.tracks.map(track => (
                      <span key={track} className="topic-tag">
                        {track}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className="pt-4 border-t flex items-center justify-between text-xs"
                  style={{ borderColor: 'var(--c-border)', color: 'var(--c-text-3)' }}
                >
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} />
                    {item.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={13} />
                    {item.teamSize}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Highlights strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
          <div className="card p-5 flex items-start gap-3.5">
            <Rocket size={20} style={{ color: 'var(--c-accent)' }} className="mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--c-text)' }}>
                Rapid Prototyping
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                Turn lab concepts into deployable MVPs with mentor reviews and live demos.
              </p>
            </div>
          </div>
          <div className="card p-5 flex items-start gap-3.5">
            <Cpu size={20} style={{ color: '#6366F1' }} className="mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--c-text)' }}>
                AI &amp; Data Tracks
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                Apply Pandas, Scikit-learn, and PyTorch directly to curated competition datasets.
              </p>
            </div>
          </div>
          <div className="card p-5 flex items-start gap-3.5">
            <Cloud size={20} style={{ color: '#3B82F6' }} className="mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--c-text)' }}>
                Cloud Deployment
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--c-text-2)' }}>
                Host APIs, containers, and dashboards on modern cloud infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
