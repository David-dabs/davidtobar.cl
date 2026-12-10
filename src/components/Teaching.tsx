import Section from './Section'
import { teaching } from '../data'

export default function Teaching() {
  return (
    <Section id="teaching" eyebrow="Teaching" title="Teaching assistant">
      <p className="-mt-4 mb-8 text-mist">Universidad Técnica Federico Santa María, 2021 — 2025</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {teaching.map((t) => (
          <div key={t.course} className="rounded-2xl border border-line bg-ink/70 p-5 backdrop-blur">
            <p className="font-mono text-xs text-halo">{t.period}</p>
            <h3 className="mt-2 font-display text-lg font-medium text-white">{t.course}</h3>
            <p className="mt-1 text-sm text-mist">{t.topic}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
