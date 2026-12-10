import type { ReactNode } from 'react'
import { motion } from 'motion/react'

type Props = { id: string; eyebrow: string; title: string; children: ReactNode }

export default function Section({ id, eyebrow, title, children }: Props) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <p className="font-mono text-xs tracking-[0.25em] text-halo uppercase">{eyebrow}</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </motion.div>
    </section>
  )
}
