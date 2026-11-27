import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data';
import { DiscordIcon, Reveal } from './ui';

const channels = [
  { label: 'LinkedIn', hint: 'Melhor canal para vagas', href: profile.links.linkedin, Icon: Linkedin },
  { label: 'GitHub', hint: 'Código dos projetos', href: profile.links.github, Icon: Github },
  { label: 'Discord', hint: 'Bate-papo rápido', href: profile.links.discord, Icon: DiscordIcon },
];

export function Contact() {
  return (
    <section id="contato" className="section">
      <div className="container-page">
        <Reveal>
          <div className="card relative overflow-hidden p-8 md:p-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-400/15 blur-3xl" aria-hidden="true" />
            <p className="mb-3 font-mono text-sm text-accent-400">
              <span className="text-slate-500">05.</span> contato
            </p>
            <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
              Procurando um dev Android? <span className="text-accent-400">Vamos conversar.</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-slate-400">
              Estou aberto a oportunidades presenciais, híbridas ou remotas. Me chama no canal que preferir.
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {channels.map(({ label, hint, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-white/[0.08] bg-ink-900/70 p-4 transition hover:-translate-y-0.5 hover:border-accent-400/40"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-white/[0.04] text-slate-300 transition group-hover:bg-accent-400 group-hover:text-ink-950">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold text-white">{label}</span>
                    <span className="block text-sm text-slate-500">{hint}</span>
                  </span>
                  <ArrowUpRight size={18} className="text-slate-500 transition group-hover:text-accent-400" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(scrollY > 800);
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.tagline}
        </p>
        <p className="font-mono text-xs">Feito com React, TypeScript e Tailwind</p>
      </div>

      <a
        href="#inicio"
        aria-label="Voltar ao topo"
        className={`fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-ink-850/90 text-slate-300 shadow-xl backdrop-blur transition hover:border-accent-400/50 hover:text-accent-400 ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp size={18} />
      </a>
    </footer>
  );
}
