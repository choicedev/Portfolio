import { useEffect } from 'react';
import { ArrowUpRight, Github, Globe, Linkedin, MapPin, UserPlus } from 'lucide-react';
import { profile } from '../data';

/** Página /cartao: cartão de visita para mostrar no celular em eventos e entrevistas. */
export default function BusinessCard() {
  useEffect(() => {
    document.title = `${profile.name} · Cartão de visita`;
  }, []);

  const links = [
    { label: 'LinkedIn', href: profile.links.linkedin, Icon: Linkedin },
    { label: 'GitHub', href: profile.links.github, Icon: Github },
    { label: 'Portfólio completo', href: '/', Icon: Globe },
  ];

  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden px-5 py-10">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full bg-accent-400/15 blur-[110px]" aria-hidden="true" />

      <article className="card-flip relative w-full max-w-sm rounded-3xl border border-white/10 bg-ink-900/90 p-7 text-center shadow-2xl backdrop-blur">
        <img src={profile.avatar} alt={`Foto de ${profile.name}`} width={96} height={96} className="mx-auto h-24 w-24 rounded-3xl object-cover ring-4 ring-accent-400/30" />
        <h1 className="mt-5 text-2xl font-bold text-white">{profile.name}</h1>
        <p className="text-slate-300">{profile.role}</p>
        <p className="mt-1 font-mono text-xs text-accent-400">{profile.headline}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin size={14} /> {profile.location}
        </p>

        <div className="mx-auto mt-6 w-44 rounded-2xl bg-white p-3">
          <img src="/qr-cartao.svg" alt="QR code que abre este cartão" width={152} height={152} className="h-auto w-full" />
        </div>
        <p className="mt-2 text-xs text-slate-500">Aponte a câmera para salvar meu contato</p>

        <a href="/fabricio-zamora.vcf" download className="btn-primary mt-6 w-full">
          <UserPlus size={18} /> Salvar contato
        </a>

        <ul className="mt-3 space-y-2">
          {links.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-left text-sm text-slate-200 transition hover:border-accent-400/40"
              >
                <Icon size={18} className="text-slate-400 group-hover:text-accent-400" />
                <span className="flex-1">{label}</span>
                <ArrowUpRight size={16} className="text-slate-500 group-hover:text-accent-400" />
              </a>
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
