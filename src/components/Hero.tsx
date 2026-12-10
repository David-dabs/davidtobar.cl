import { motion } from 'motion/react'
import { ArrowDown, Mail, FileText } from 'lucide-react'
import { profile } from '../data'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center">
      <div className="mx-auto w-full max-w-5xl px-4 pt-16 sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-mono text-xs tracking-[0.25em] text-halo uppercase"
        >
          {profile.role}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="mt-5 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8 }}
          className="mt-6 max-w-xl text-lg text-mist sm:text-xl"
        >
          {profile.tagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href="#publications"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-void transition hover:bg-halo"
          >
            <FileText size={16} /> Research
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-ink/60 px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:border-halo"
          >
            <Mail size={16} /> Get in touch
          </a>
        </motion.div>
        <p className="mt-16 font-mono text-[11px] text-mist/70">
          Background: a toy cosmic web — halos clustered along filaments, slowly spinning.
        </p>
      </div>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-mist hover:text-white"
      >
        <ArrowDown className="animate-bounce" size={20} />
      </a>
    </section>
  )
}
