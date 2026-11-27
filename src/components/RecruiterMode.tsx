import { useRef } from 'react';
import { Briefcase, Github, GraduationCap, Linkedin, MapPin, X, Zap } from 'lucide-react';
import { profile, recruiterSummary } from '../data';

const DIALOG_ID = 'resumo-30s';

/** Botão que abre o resumo. Pode aparecer em vários lugares; o diálogo é um só. */
export function RecruiterButton({ className = 'btn-primary !py-2' }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => (document.getElementById(DIALOG_ID) as HTMLDialogElement | null)?.showModal()}
    >
      <Zap size={16} /> Resumo em 30s
    </button>
  );
}

export default function RecruiterMode() {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      id={DIALOG_ID}
      aria-labelledby="resumo-titulo"
      // Clique fora do cartão fecha
      onClick={(e) => e.target === ref.current && close()}
      className="resumo m-auto w-[min(92vw,640px)] rounded-3xl border border-white/10 bg-ink-900 p-0 text-slate-300 shadow-2xl backdrop:bg-ink-950/80 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-6 sm:p-8">
        <button type="button" onClick={close} aria-label="Fechar resumo" className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white">
          <X size={20} />
        </button>

        <p className="mb-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-400">
          <Zap size={13} /> resumo para recrutadores
        </p>

        <div className="flex items-center gap-4">
          <img src={profile.avatar} alt="" width={64} height={64} className="h-16 w-16 rounded-2xl object-cover" />
          <div>
            <h2 id="resumo-titulo" className="text-2xl font-bold text-white">{profile.name}</h2>
            <p className="text-slate-300">{profile.role}</p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
          <div className="flex gap-3">
            <Briefcase size={18} className="mt-0.5 shrink-0 text-accent-400" />
            <div>
              <dt className="text-slate-500">Experiência</dt>
              <dd className="text-slate-200">{recruiterSummary.experience}</dd>
            </div>
          </div>
          <div className="flex gap-3">
            <MapPin size={18} className="mt-0.5 shrink-0 text-accent-400" />
            <div>
              <dt className="text-slate-500">Disponibilidade</dt>
              <dd className="text-slate-200">
                {profile.location} · {profile.workModes}
              </dd>
            </div>
          </div>
          <div className="flex gap-3 sm:col-span-2">
            <GraduationCap size={18} className="mt-0.5 shrink-0 text-accent-400" />
            <div>
              <dt className="text-slate-500">Formação</dt>
              <dd className="text-slate-200">{recruiterSummary.education}</dd>
            </div>
          </div>
        </dl>

        <h3 className="mb-2 mt-6 text-sm text-slate-500">Destaques</h3>
        <ul className="space-y-1.5 text-sm">
          {recruiterSummary.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-slate-200">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
              {h}
            </li>
          ))}
        </ul>

        <h3 className="mb-2 mt-6 text-sm text-slate-500">Stack principal</h3>
        <ul className="flex flex-wrap gap-2">
          {recruiterSummary.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Linkedin size={16} /> Falar no LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <Github size={16} /> GitHub
          </a>
          <a href="#experiencia" onClick={close} className="btn-ghost">
            Ver detalhes
          </a>
        </div>
      </div>
    </dialog>
  );
}
