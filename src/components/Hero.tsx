import { ArrowRight, Github, Linkedin, MapPin } from 'lucide-react';
import { highlights, profile } from '../data';
import { DiscordIcon, Reveal } from './ui';

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-accent-400/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-16 pb-20 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Reveal>
            {profile.available && (
              <p className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-accent-400/25 bg-accent-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-accent-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
                </span>
                Disponível para novas oportunidades · {profile.workModes}
              </p>
            )}
          </Reveal>

          <Reveal delay={80}>
            <p className="mb-3 font-mono text-sm text-slate-400">Olá, eu sou</p>
            <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">{profile.name}</h1>
            <p className="mt-4 text-2xl font-semibold text-slate-200 sm:text-3xl">
              {profile.role}
              <span className="caret ml-1 text-accent-400" aria-hidden="true">_</span>
            </p>
            <p className="mt-3 font-mono text-sm text-accent-400/90">{profile.headline}</p>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">{profile.pitch}</p>
          </Reveal>

          <Reveal delay={240} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projetos" className="btn-primary">
              Ver projetos <ArrowRight size={16} />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <Linkedin size={16} /> LinkedIn
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg p-2.5 text-slate-400 transition hover:bg-white/5 hover:text-white">
                <Github size={20} />
              </a>
              <a href={profile.links.discord} target="_blank" rel="noopener noreferrer" aria-label="Discord" className="rounded-lg p-2.5 text-slate-400 transition hover:bg-white/5 hover:text-white">
                <DiscordIcon />
              </a>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-8 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={15} /> {profile.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-[260px] sm:max-w-sm">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent-400/30 via-transparent to-sky-500/20 blur-2xl" aria-hidden="true" />
          <div className="card relative overflow-hidden rounded-[2rem] p-2">
            <img
              src={profile.avatar}
              alt={`Foto de ${profile.name}`}
              width={400}
              height={400}
              className="aspect-square w-full rounded-[1.6rem] object-cover"
            />
          </div>
          <div className="card animate-float absolute -bottom-6 -left-6 hidden p-4 font-mono text-xs leading-relaxed shadow-2xl sm:block">
            <p><span className="text-sky-400">@Composable</span></p>
            <p>
              <span className="text-violet-400">fun</span> <span className="text-accent-300">Dev</span>() {'{'}
            </p>
            <p className="pl-4 text-slate-400">
              Text(<span className="text-amber-300">"Kotlin ♥"</span>)
            </p>
            <p>{'}'}</p>
          </div>
        </Reveal>
      </div>

      <div className="container-page relative pb-8">
        <Reveal delay={350}>
          <dl className="grid grid-cols-1 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.06] bg-ink-900/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {highlights.map((h) => (
              <div key={h.label} className="flex flex-col gap-1 px-6 py-5">
                <dt className="text-sm text-slate-400">{h.label}</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-white">{h.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
