import { useState, type ReactNode } from 'react';
import { ArrowDown, FileCode2, Github } from 'lucide-react';
import { architecture } from '../data';
import { Reveal, SectionHeading } from './ui';

const REPO = 'https://github.com/choicedev/ApplicationAlarm/blob/HEAD/app/src/main/java/com/choice/wakeuplanner/';

// shortcut: realce por regex cobre só o básico de Kotlin, suficiente para trechos curtos e fixos
const TOKEN = /(\/\/.*)|("(?:[^"\\]|\\.)*")|(@\w+)|\b(fun|class|interface|val|var|override|suspend|return|private|constructor|operator|data|object|by)\b|\b([A-Z]\w*)\b/g;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of code.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(code.slice(last, i));
    const cls = m[1] ? 'text-slate-500 italic' : m[2] ? 'text-amber-300' : m[3] ? 'text-sky-400' : m[4] ? 'text-violet-400' : 'text-accent-300';
    out.push(
      <span key={i} className={cls}>
        {m[0]}
      </span>,
    );
    last = i + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

export default function Architecture() {
  const [active, setActive] = useState(0);
  const layer = architecture[active];

  return (
    <section id="arquitetura" className="section bg-ink-900/50">
      <div className="container-page">
        <SectionHeading
          index="04"
          eyebrow="arquitetura"
          title="Por dentro do WakeUp Planner"
          subtitle="Clean Architecture na prática: passe o mouse (ou toque) em cada camada para ver o código real do repositório."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr]">
          <Reveal className="min-w-0">
            <ol className="flex flex-col items-stretch" aria-label="Camadas da arquitetura">
              {architecture.map((l, i) => (
                <li key={l.name} className="flex flex-col items-center">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    aria-controls="arq-codigo"
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition duration-200 ${
                      active === i
                        ? 'border-accent-400/60 bg-accent-400/10 shadow-[0_0_30px_-10px_rgba(61,220,132,0.6)]'
                        : 'border-white/[0.08] bg-ink-850/70 hover:border-white/20'
                    }`}
                  >
                    <span className={`font-semibold ${active === i ? 'text-white' : 'text-slate-300'}`}>{l.name}</span>
                    <span className="font-mono text-[11px] text-slate-500">{l.tech}</span>
                  </button>
                  {i < architecture.length - 1 && (
                    <ArrowDown size={16} className={`my-1.5 transition ${active > i ? 'text-accent-400' : 'text-ink-600'}`} aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={100} className="min-w-0">
            <div id="arq-codigo" aria-live="polite" className="card flex h-full flex-col overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-3">
                <span className="flex items-center gap-2 font-mono text-xs text-slate-400">
                  <FileCode2 size={14} className="text-accent-400" /> {layer.file}
                </span>
                <a
                  href={REPO + layer.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition hover:text-accent-400"
                >
                  <Github size={13} /> ver arquivo
                </a>
              </div>
              <p className="border-b border-white/[0.06] px-5 py-3 text-sm text-slate-300">{layer.role}</p>
              <pre key={active} className="arq-code flex-1 overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-slate-300">
                <code>{highlight(layer.code)}</code>
              </pre>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
