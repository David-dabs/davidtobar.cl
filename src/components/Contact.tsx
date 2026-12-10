import { useState, type FormEvent } from 'react'
import { Send, CheckCircle2, AlertCircle, Loader2, Mail } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const field =
  'w-full rounded-xl border border-line bg-void/70 px-4 py-3 text-white placeholder:text-mist/50 outline-none transition focus:border-halo'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error || 'Something went wrong.')
      setStatus('sent')
      form.reset()
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4 text-mist">
          <p>Questions about my research, collaborations, or anything about halos and the cosmic web — I'd like to hear from you.</p>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 text-halo hover:underline">
            <Mail size={16} /> {profile.email}
          </a>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-line bg-ink/70 p-6 backdrop-blur">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm text-mist">Name</span>
              <input name="name" required maxLength={100} autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm text-mist">Email</span>
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-sm text-mist">Message</span>
            <textarea name="message" required minLength={10} maxLength={5000} rows={5} className={field} />
          </label>
          {/* Honeypot: hidden from people, bots tend to fill it in */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-void transition hover:bg-halo disabled:opacity-60"
            >
              {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p aria-live="polite" className="text-sm">
              {status === 'sent' && (
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 size={16} /> Thanks — I'll get back to you soon.
                </span>
              )}
              {status === 'error' && (
                <span className="inline-flex items-center gap-1.5 text-rose-400">
                  <AlertCircle size={16} /> {error}
                </span>
              )}
            </p>
          </div>
        </form>
      </div>
    </Section>
  )
}
