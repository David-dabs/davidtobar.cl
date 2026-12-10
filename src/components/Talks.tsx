import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Mic, Presentation, Users, MapPin } from 'lucide-react'
import Section from './Section'
import { talks, type Talk } from '../data'

const kindIcon: Record<Talk['kind'], typeof Mic> = { Oral: Mic, Poster: Presentation, Attendee: Users }

export default function Talks() {
  const [emblaRef, embla] = useEmblaCarousel({ align: 'start', dragFree: false })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const update = useCallback(() => {
    if (!embla) return
    setCanPrev(embla.canScrollPrev())
    setCanNext(embla.canScrollNext())
  }, [embla])

  useEffect(() => {
    if (!embla) return
    update()
    embla.on('select', update).on('reInit', update)
    return () => {
      embla.off('select', update).off('reInit', update)
    }
  }, [embla, update])

  return (
    <Section id="talks" eyebrow="Conferences & seminars" title="Talks and posters">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y">
          {talks.map((t) => {
            const Icon = kindIcon[t.kind]
            return (
              <article key={t.event + t.date} className="min-w-0 shrink-0 grow-0 basis-[88%] pl-4 sm:basis-1/2 lg:basis-1/3">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-ink/70 p-6 backdrop-blur">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 text-halo">
                      <Icon size={14} /> {t.kind}
                    </span>
                    <span className="text-mist">{t.date}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium leading-snug text-white">{t.title}</h3>
                  <p className="mt-3 text-sm text-mist">{t.event}</p>
                  <p className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs text-mist/80">
                    <MapPin size={13} /> {t.place}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button
          onClick={() => embla?.scrollPrev()}
          disabled={!canPrev}
          aria-label="Previous talk"
          className="rounded-full border border-line p-2.5 text-white transition hover:border-halo disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => embla?.scrollNext()}
          disabled={!canNext}
          aria-label="Next talk"
          className="rounded-full border border-line p-2.5 text-white transition hover:border-halo disabled:opacity-30"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </Section>
  )
}
