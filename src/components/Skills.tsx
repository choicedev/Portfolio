import { skillGroups } from '../data';
import { Reveal, SectionHeading, spotlight } from './ui';

export default function Skills() {
  return (
    <section id="habilidades" className="section bg-ink-900/50">
      <div className="container-page">
        <SectionHeading index="04" eyebrow="habilidades" title="Stack do dia a dia" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.category} delay={i * 60}>
              <article onMouseMove={spotlight} className="card spotlight h-full p-6 transition hover:border-white/[0.12]">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden="true" />
                  {g.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li key={s} className="chip transition hover:border-accent-400/40 hover:text-white">
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
