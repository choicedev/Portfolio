import { useRef, useState } from 'react';
import { Smartphone, X } from 'lucide-react';

/** Dentro do celular o site é carregado com ?app, e aí o botão não aparece (evita celular dentro de celular). */
export const isEmbedded = new URLSearchParams(location.search).has('app');

export default function PhonePreview() {
  const ref = useRef<HTMLDialogElement>(null);
  // Só monta o iframe quando abre, para não carregar o site duas vezes à toa
  const [mounted, setMounted] = useState(false);

  if (isEmbedded) return null;

  const open = () => {
    setMounted(true);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="fixed bottom-6 left-6 z-40 hidden items-center gap-2 rounded-full border border-white/10 bg-ink-850/90 px-4 py-2.5 text-sm font-medium text-slate-200 shadow-xl backdrop-blur transition hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-300 lg:inline-flex"
      >
        <Smartphone size={16} /> Ver como app
      </button>

      <dialog
        ref={ref}
        aria-label="Portfólio em um celular"
        onClick={(e) => e.target === ref.current && close()}
        className="phone-dialog m-auto overflow-visible bg-transparent p-0backdrop:bg-ink-950/85 backdrop:backdrop-blur-md"
      >
        <div className="flex items-start gap-4">
          {/* Moldura estilo Pixel */}
          <div className="phone relative rounded-[3rem] border border-white/15 bg-[#1b1f26] p-3 shadow-[0_40px_120px_-20px_rgba(61,220,132,0.35)]">
            <div className="absolute -right-[5px] top-28 h-16 w-1.5 rounded-r bg-[#2a303a]" />
            <div className="absolute -right-[5px] top-48 h-24 w-1.5 rounded-r bg-[#2a303a]" />
            <div className="relative overflow-hidden rounded-[2.3rem] bg-ink-950" style={{ height: 'min(84vh, 800px)', aspectRatio: '9 / 19.5' }}>
              <span className="absolute left-1/2 top-2.5 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-black ring-2 ring-white/5" />
              {mounted && <iframe src="/?app" title="Portfólio na versão mobile" className="h-full w-full border-0" />}
            </div>
          </div>
          <button type="button" onClick={close} aria-label="Fechar" className="rounded-full border border-white/10 bg-ink-850 p-2.5 text-slate-300 hover:text-white">
            <X size={18} />
          </button>
        </div>
      </dialog>
    </>
  );
}
