import Section from './Section'
import { education } from '../data'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Training">
      <ol className="relative space-y-12 border-l border-line pl-8">
        {education.map((e) => (
          <li key={e.degree} className="relative">
            <span className="absolute top-1.5 -left-[37px] h-3 w-3 rounded-full bg-halo shadow-[0_0_16px_var(--color-halo)]" />
            <p className="font-mono text-xs text-mist">{e.period}</p>
            <h3 className="mt-1 font-display text-2xl font-medium text-white">{e.degree}</h3>
            <p className="text-mist">{e.school}</p>
            <p className="mt-4 text-white/90">
              <span className="text-mist">Thesis — </span>
              <em>{e.thesis}</em>
            </p>
            <p className="mt-1 text-sm text-mist">Supervised by {e.supervisors}</p>
            {e.collaborators && <p className="text-sm text-mist">Collaborators: {e.collaborators}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {e.topics.map((t) => (
                <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs text-mist">{t}</span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
