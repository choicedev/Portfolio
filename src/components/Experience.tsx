import { useState } from 'react';
import { ChevronDown, ExternalLink, MapPin } from 'lucide-react';
import { experiences, gitLog } from '../data';
import type { GitCommit } from '../types';
import { Reveal, SectionHeading } from './ui';

// Geometria do grafo (px): duas faixas, main (L0) e a branch da experiência (L1)
const L0 = 16;
const L1 = 40;
const DOT_Y = 20;

function Graph({ c, first, last }: { c: GitCommit; first: boolean; last: boolean }) {
  const onBranch = c.kind === 'commit' || c.kind === 'branch';
  const main = 'absolute w-0.5 -translate-x-1/2 bg-slate-600';
  const branch = 'absolute w-0.5 -translate-x-1/2 bg-accent-500/70';
  const highlight = c.kind === 'merge' || first;

  return (
    <div className="relative w-14 shrink-0" aria-hidden="true">
      {/* main */}
      <span className={main} style={{ left: L0, top: first ? DOT_Y : 0, bottom: last ? undefined : 0, height: last ? DOT_Y : undefined }} />
      {/* branch */}
      {c.kind === 'merge' && <span className={branch} style={{ left: L1, top: 40, bottom: 0 }} />}
      {c.kind === 'commit' && <span className={branch} style={{ left: L1, top: 0, bottom: 0 }} />}
      {c.kind === 'branch' && <span className={branch} style={{ left: L1, top: 0, height: DOT_Y }} />}
      {(c.kind === 'merge' || c.kind === 'branch') && (
        <svg className="absolute left-0 top-0 h-11 w-14 overflow-visible" fill="none">
          <path
            d={c.kind === 'merge' ? `M${L1} 40 C${L1} 28 ${L0} 32 ${L0} ${DOT_Y}` : `M${L1} ${DOT_Y} C${L1} 32 ${L0} 28 ${L0} 44`}
            className="stroke-accent-500/70"
            strokeWidth="2"
          />
        </svg>
      )}
      {/* commit */}
      <span
        className={`absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink-950 ${
          onBranch ? 'bg-accent-400' : highlight ? 'bg-accent-400 shadow-[0_0_0_4px_rgba(61,220,132,0.18)]' : 'bg-slate-400'
        }`}
        style={{ left: onBranch ? L1 : L0, top: DOT_Y }}
      />
    </div>
  );
}

function Details({ index }: { index: number }) {
  const exp = experiences[index];
  return (
    <div className="card mb-4 mt-2 p-5 font-sans">
      <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
      <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-slate-400">
        <span className="font-medium text-slate-200">{exp.company}</span>
        <span>
          {exp.period} · {exp.duration}
        </span>
        <span className="inline-flex items-center gap-1">
          <MapPin size={13} /> {exp.place}
        </span>
      </p>
      <p className="mt-4 text-slate-300">{exp.summary}</p>
      <ul className="mt-3 space-y-2">
        {exp.bullets.map((b) => (
          <li key={b} className="flex gap-3 text-sm leading-relaxed text-slate-400">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
            {b}
          </li>
        ))}
      </ul>
      {exp.technologies.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias">
          {exp.technologies.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      )}
      <a href={exp.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-accent-400">
        Site da {exp.company} <ExternalLink size={13} />
      </a>
    </div>
  );
}

export default function Experience() {
  // Experiência mais recente começa aberta
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experiencia" className="section bg-ink-900/50">
      <div className="container-page">
        <SectionHeading
          index="02"
          eyebrow="experiência"
          title="Minha carreira, em git log"
          subtitle="Cada empresa é uma branch que voltou para a main. Clique num merge para ver os detalhes."
        />

        <Reveal>
          <div className="card overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400/70" />
              <span className="h-3 w-3 rounded-full bg-amber-300/70" />
              <span className="h-3 w-3 rounded-full bg-accent-400/70" />
              <p className="ml-3 truncate font-mono text-xs text-slate-500">
                ~/carreira <span className="text-accent-400">$</span> git log --graph --oneline
              </p>
            </div>

            <ol className="px-3 py-4 font-mono text-[13px] sm:px-5">
              {gitLog.map((c, i) => {
                const expandable = c.experience !== undefined;
                const isOpen = expandable && open === c.experience;
                const line = (
                  <span className="flex min-h-[40px] flex-1 flex-wrap items-center gap-x-2.5 gap-y-1 py-2 text-left">
                    <span className="text-amber-300/80">{c.hash}</span>
                    {c.refs?.map((r) => (
                      <span
                        key={r}
                        className={`rounded px-1.5 py-0.5 text-[11px] ${
                          r.startsWith('HEAD') ? 'bg-accent-400 text-ink-950' : 'bg-sky-400/15 text-sky-300'
                        }`}
                      >
                        {r}
                      </span>
                    ))}
                    <span className={c.kind === 'merge' ? 'font-semibold text-white' : 'text-slate-300'}>{c.message}</span>
                    {expandable && (
                      <span className="font-sans text-xs text-slate-500">— {experiences[c.experience!].title}</span>
                    )}
                    <span className="ml-auto pl-2 text-xs text-slate-500">{c.date}</span>
                    {expandable && (
                      <ChevronDown size={16} className={`text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    )}
                  </span>
                );

                return (
                  <li key={c.hash} className="relative flex">
                    <Graph c={c} first={i === 0} last={i === gitLog.length - 1} />
                    <div className="min-w-0 flex-1">
                      {expandable ? (
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : c.experience!)}
                          aria-expanded={isOpen}
                          className="flex w-full rounded-lg px-2 transition hover:bg-white/[0.04]"
                        >
                          {line}
                        </button>
                      ) : (
                        <div className="flex px-2">{line}</div>
                      )}
                      {isOpen && <Details index={c.experience!} />}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
