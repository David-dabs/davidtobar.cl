import { ExternalLink } from 'lucide-react'
import Section from './Section'
import { publications, profile } from '../data'

export default function Publications() {
  return (
    <Section id="publications" eyebrow="Research" title="Publications">
      <ol className="space-y-6">
        {publications.map((p) => (
          <li key={p.title} className="group rounded-2xl border border-line bg-ink/70 p-6 backdrop-blur transition hover:border-halo/60 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-mist">
              <span className="rounded bg-halo/10 px-2 py-0.5 text-halo">{p.year}</span>
              <span>{p.venue}</span>
              <span className="text-mist/60">{p.details}</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-medium text-white sm:text-2xl">{p.title}</h3>
            <p className="mt-3 text-sm text-mist">
              {p.authors.map((a, i) => (
                <span key={a}>
                  <span className={a.startsWith(profile.name) ? 'font-semibold text-white' : ''}>{a}</span>
                  {i < p.authors.length - 1 ? ', ' : ''}
                </span>
              ))}
            </p>
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-halo hover:underline"
            >
              Find on NASA ADS <ExternalLink size={14} />
            </a>
          </li>
        ))}
      </ol>
    </Section>
  )
}
