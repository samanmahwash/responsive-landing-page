import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import Reveal from './Reveal.jsx'

const TESTIMONIALS = [
  {
    name: 'Amara Chen',
    role: 'VP of Product, Flowdesk',
    initials: 'AC',
    review:
      'Nexora rebuilt our entire platform in under three months. The attention to detail and speed of delivery was unlike any agency we\u2019ve worked with before.',
  },
  {
    name: 'Marcus Reyes',
    role: 'Founder, Lumio',
    initials: 'MR',
    review:
      'Our conversion rate jumped 40% after the redesign. The team understood our brand instantly and translated it into a beautiful, functional product.',
  },
  {
    name: 'Priya Nair',
    role: 'CTO, Northwind Labs',
    initials: 'PN',
    review:
      'Reliable, communicative, and genuinely great engineers. They shipped a scalable architecture that\u2019s held up as we\u2019ve 10x\u2019d our user base.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Testimonials</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Loved by <span className="text-gradient">product teams</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="glass flex h-full flex-col rounded-xl3 p-8 shadow-glass"
              >
                <Quote size={28} className="mb-4 text-primary/50" />

                <div className="mb-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={14} className="fill-secondary text-secondary" />
                  ))}
                </div>

                <p className="flex-1 text-sm leading-relaxed text-slate-250/80">"{t.review}"</p>

                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary font-display text-sm font-semibold text-white">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-slate-250/60">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
