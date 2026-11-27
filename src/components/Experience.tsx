import { useState } from 'react';
import { ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import { experiences } from '../data';
import { Reveal, SectionHeading } from './ui';

export default function Experience() {
  // Primeira experiência aberta; as outras expandem ao clicar
  const [open, setOpen] = useState(0);

  return (
    <section id="experiencia" className="section bg-ink-900/50">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="experiência"
          title="Onde já trabalhei"
          subtitle="Mais de 5 anos com Android, do estágio a um app B2B usado em operações reais de campo."
        />

        <ol className="relative border-l border-white/[0.08] md:ml-4">
          {experiences.map((exp, i) => {
            const isOpen = open === i;
            return (
              <li key={exp.company} className="relative pb-10 pl-8 last:pb-0 md:pl-12">
                <span
                  className={`absolute -left-[7px] top-7 h-3.5 w-3.5 rounded-full border-2 border-ink-950 transition ${
                    isOpen ? 'bg-accent-400 shadow-[0_0_0_4px_rgba(61,220,132,0.15)]' : 'bg-ink-600'
                  }`}
                  aria-hidden="true"
                />
                <Reveal delay={i * 80}>
                  <article className={`card transition ${isOpen ? 'border-white/[0.12]' : 'hover:border-white/[0.1]'}`}>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      aria-controls={`exp-${i}`}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div>
                        <p className="mb-1 font-mono text-xs text-accent-400">
                          {exp.period} · {exp.duration}
                        </p>
                        <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-slate-400">
                          <span className="font-medium text-slate-200">{exp.company}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={13} /> {exp.place}
                          </span>
                        </p>
                      </div>
                      <ChevronDown
                        size={20}
                        className={`mt-1 shrink-0 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <div
                      id={`exp-${i}`}
                      className={`grid transition-all duration-500 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-white/[0.06] px-6 pb-6 pt-5">
                          <p className="mb-4 text-slate-300">{exp.summary}</p>
                          <ul className="space-y-2.5">
                            {exp.bullets.map((b) => (
                              <li key={b} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
                                {b}
                              </li>
                            ))}
                          </ul>
                          {exp.technologies.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-2">
                              {exp.technologies.map((t) => (
                                <span key={t} className="chip">
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-accent-400"
                          >
                            Site da {exp.company} <ExternalLink size={13} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
