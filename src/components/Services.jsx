import { motion } from 'framer-motion'
import { Palette, Code2, Smartphone, Cloud, Sparkles, BarChart3 } from 'lucide-react'
import Reveal from './Reveal.jsx'

const SERVICES = [
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Human-centered interfaces crafted with research, wireframes, and pixel-perfect visual design.',
  },
  {
    icon: Code2,
    title: 'Web Development',
    desc: 'Fast, scalable web applications built with modern frameworks and clean architecture.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    desc: 'Native-feeling iOS and Android experiences that keep users coming back.',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    desc: 'Reliable, auto-scaling infrastructure so your product performs under any load.',
  },
  {
    icon: Sparkles,
    title: 'AI Integration',
    desc: 'Practical AI features — from smart search to automation — built into your product.',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    desc: 'Actionable dashboards and reporting that turn raw data into growth decisions.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">What we do</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Services built for <span className="text-gradient">modern products</span>
          </h2>
          <p className="mt-4 text-slate-250/70">
            Everything you need to design, build, and scale a digital product — under one roof.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="glass group h-full rounded-xl3 p-8 shadow-glass transition-shadow duration-300 hover:shadow-glow"
                >
                  <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl2 bg-gradient-to-br from-primary/20 to-secondary/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                    <Icon size={24} className="text-secondary transition-colors group-hover:text-white" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-250/70">{service.desc}</p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
