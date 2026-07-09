import { motion } from 'framer-motion'
import { CheckCircle2, Gauge, Rocket } from 'lucide-react'
import Reveal from './Reveal.jsx'

const FEATURES = [
  'Fast Performance',
  'Responsive Design',
  'Secure Development',
  'SEO Friendly',
  'Modern Technologies',
  '24/7 Support',
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left: illustration */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-tr from-primary/20 to-secondary/10 blur-3xl" />
          <div className="glass-strong relative mx-auto max-w-md rounded-xl3 p-8 shadow-glass">
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl2 bg-gradient-to-br from-primary to-secondary">
                <Rocket size={20} className="text-white" />
              </span>
              <span className="glass rounded-full px-3 py-1 text-xs font-medium text-secondary">Live</span>
            </div>

            <div className="mt-6 space-y-4">
              <div className="h-3 w-3/4 rounded-full bg-white/10" />
              <div className="h-3 w-1/2 rounded-full bg-white/10" />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-xl2 bg-white/5 p-4">
                <Gauge size={18} className="text-secondary" />
                <p className="mt-3 font-display text-2xl font-bold text-white">99.9%</p>
                <p className="text-xs text-slate-250/60">Uptime</p>
              </div>
              <div className="rounded-xl2 bg-white/5 p-4">
                <p className="font-display text-2xl font-bold text-white">0.4s</p>
                <p className="text-xs text-slate-250/60">Avg. load time</p>
              </div>
            </div>

            <div className="animate-float absolute -bottom-6 -right-6 rounded-xl2 glass px-4 py-3 shadow-glass">
              <p className="text-xs font-medium text-white">Build passed ✓</p>
            </div>
          </div>
        </Reveal>

        {/* Right: features */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Why choose us</span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineering quality you can <span className="text-gradient">measure</span>
            </h2>
            <p className="mt-4 text-slate-250/70">
              We combine thoughtful design with disciplined engineering, so every product we ship is fast,
              secure, and built to last.
            </p>
          </Reveal>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FEATURES.map((feature, i) => (
              <Reveal key={feature} delay={i * 0.08}>
                <motion.li
                  whileHover={{ x: 4 }}
                  className="glass flex items-center gap-3 rounded-xl2 px-4 py-3.5"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -45 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + 0.2, type: 'spring', stiffness: 300, damping: 15 }}
                  >
                    <CheckCircle2 size={20} className="shrink-0 text-secondary" />
                  </motion.span>
                  <span className="text-sm font-medium text-white">{feature}</span>
                </motion.li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
