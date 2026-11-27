import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RecruiterButton } from './RecruiterMode';

const nav = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'arquitetura', label: 'Arquitetura' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'contato', label: 'Contato' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setScrolled(scrollY > 20);
      setProgress(max > 0 ? scrollY / max : 0);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // Destaca no menu a seção que está no meio da tela
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#inicio" className="group flex items-center gap-2 font-mono text-sm font-semibold text-white" aria-label="Início">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-400 text-ink-950 transition group-hover:rotate-6">FZ</span>
          <span className="hidden sm:inline">
            fabricio<span className="text-accent-400">.dev</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`rounded-lg px-3 py-2 text-sm transition ${
                    active === id ? 'bg-white/[0.06] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <RecruiterButton className="btn-primary hidden !py-2 lg:inline-flex" />

        <button
          type="button"
          className="rounded-lg p-2 text-slate-300 hover:bg-white/5 lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="container-page pb-6 lg:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-slate-200 hover:bg-white/5">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div onClick={() => setOpen(false)} className="mt-3">
            <RecruiterButton className="btn-primary w-full" />
          </div>
        </nav>
      )}

      <div
        className="absolute bottom-0 left-0 h-px origin-left bg-accent-400"
        style={{ width: '100%', transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
