import Section from './Section'
import { skills } from '../data'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills">
      <dl className="grid gap-8 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="font-mono text-xs tracking-widest text-mist uppercase">{s.group}</dt>
            <dd className="mt-3 flex flex-wrap gap-2">
              {s.items.map((i) => (
                <span key={i} className="rounded-lg border border-line bg-ink/70 px-3 py-1.5 text-sm text-white/90">{i}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
