import { GraduationCap } from 'lucide-react';
import { about } from '../data';
import { Reveal, SectionHeading, spotlight } from './ui';

export default function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-page">
        <SectionHeading index="01" eyebrow="sobre mim" title="Engenharia pragmática para apps que não podem parar." />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="space-y-5 text-lg leading-relaxed text-slate-400">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="text-base text-slate-500">🎮 {about.funFact}</p>

            <div className="card mt-8 flex items-start gap-4 p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-400/10 text-accent-400">
                <GraduationCap size={22} />
              </span>
              <div>
                <p className="font-semibold text-white">{about.education.course}</p>
                <p className="text-sm text-slate-400">
                  {about.education.school} · {about.education.period}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {about.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <article onMouseMove={spotlight} className="card spotlight h-full p-6 transition hover:border-white/[0.12]">
                  <p className="mb-4 font-mono text-xs text-accent-400">0{i + 1}</p>
                  <h3 className="mb-2 font-semibold text-white">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
