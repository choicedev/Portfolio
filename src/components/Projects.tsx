import { useState } from 'react';
import { AlarmClock, ArrowUpRight, Github, Star } from 'lucide-react';
import { profile, projects } from '../data';
import type { Project } from '../types';
import { Reveal, SectionHeading, spotlight } from './ui';

const filters = ['Todos', 'Android', 'Infra'] as const;

function ProjectCard({ project, big }: { project: Project; big?: boolean }) {
  return (
    <article
      onMouseMove={spotlight}
      className="card spotlight group relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-white/[0.14]"
    >
      {big && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.06] bg-ink-800">
          {project.image ? (
            <img
              src={project.image}
              alt={`Captura de tela do projeto ${project.title}`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(61,220,132,0.18),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(56,189,248,0.12),transparent_50%)]">
              <div className="flex h-40 w-24 flex-col items-center justify-center gap-2 rounded-[1.4rem] border-4 border-ink-600 bg-ink-900 shadow-2xl transition duration-500 group-hover:-rotate-3">
                <AlarmClock className="text-accent-400" size={30} />
                <span className="font-mono text-lg font-semibold text-white">07:30</span>
              </div>
            </div>
          )}
          <span className="chip absolute left-4 top-4 gap-1 border-accent-400/30 bg-ink-950/80 text-accent-300 backdrop-blur">
            <Star size={12} /> Destaque
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold text-white">
            {/* O link cobre o card inteiro */}
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
              {project.title}
            </a>
          </h3>
          <span className="flex items-center gap-1 text-slate-500 transition group-hover:text-accent-400" aria-hidden="true">
            <Github size={16} />
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
        <p className="mb-6 text-sm leading-relaxed text-slate-400">{project.description}</p>
        <ul className="mt-auto flex flex-wrap gap-2" aria-label="Tecnologias">
          {project.techStack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos');
  const visible = projects.filter((p) => filter === 'Todos' || p.category === filter);
  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <section id="projetos" className="section">
      <div className="container-page">
        <SectionHeading
          index="03"
          eyebrow="projetos"
          title="Coisas que construí"
          subtitle="Projetos pessoais para estudar o ecossistema Android moderno e, às vezes, só pela diversão de fuçar."
        />

        <Reveal className="mb-10 flex flex-wrap gap-2" >
          <div role="group" aria-label="Filtrar projetos" className="inline-flex rounded-xl border border-white/[0.08] bg-ink-900 p-1">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  filter === f ? 'bg-accent-400 text-ink-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                {f}
                <span className="ml-1.5 opacity-60">
                  {f === 'Todos' ? projects.length : projects.filter((p) => p.category === f).length}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {featured.length > 0 && (
          <div className="mb-6 grid gap-6 md:grid-cols-2">
            {featured.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <ProjectCard project={p} big />
              </Reveal>
            ))}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {rest.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a href={`${profile.links.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github size={16} /> Ver todos os repositórios
          </a>
        </Reveal>
      </div>
    </section>
  );
}
