import { MapPin, GraduationCap } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Simulating the universe's scaffolding">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-mist">
          {profile.bio.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="space-y-5 rounded-2xl border border-line bg-ink/70 p-6 backdrop-blur">
          <div className="flex items-start gap-3 text-sm text-mist">
            <GraduationCap size={18} className="mt-0.5 shrink-0 text-halo" />
            <span>{profile.affiliation}</span>
          </div>
          <div className="flex items-start gap-3 text-sm text-mist">
            <MapPin size={18} className="mt-0.5 shrink-0 text-halo" />
            <span>{profile.location}</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {profile.interests.map((i) => (
              <span key={i} className="rounded-full border border-line px-3 py-1 text-xs text-white/90">{i}</span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
