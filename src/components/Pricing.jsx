import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import Reveal from './Reveal.jsx'

const PLANS = [
  {
    name: 'Starter',
    price: 19,
    desc: 'For individuals getting started',
    features: ['5 Projects', 'Basic Support', 'Analytics'],
    featured: false,
  },
  {
    name: 'Professional',
    price: 49,
    desc: 'For growing teams that ship often',
    features: ['Unlimited Projects', 'Priority Support', 'Advanced Analytics', 'Team Access'],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 99,
    desc: 'For organizations at scale',
    features: ['Dedicated Manager', 'Unlimited Everything', 'Custom Integrations', 'Premium Support'],
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Pricing</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Simple, transparent <span className="text-gradient">pricing</span>
          </h2>
          <p className="mt-4 text-slate-250/70">Choose a plan that fits your team. Upgrade anytime.</p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.03, y: -6 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`relative h-full rounded-xl3 p-8 ${
                  plan.featured
                    ? 'border-gradient glass-strong shadow-glow lg:scale-105'
                    : 'glass shadow-glass'
                }`}
              >
                {plan.featured && (
                  <span className="btn-gradient absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white shadow-glow">
                    <Star size={12} fill="currentColor" />
                    Most Popular
                  </span>
                )}

                <h3 className="font-display text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-250/60">{plan.desc}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold text-white">${plan.price}</span>
                  <span className="text-sm text-slate-250/60">/month</span>
                </div>

                <ul className="mt-8 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-slate-250/80">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary/15">
                        <Check size={12} className="text-secondary" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-9 w-full rounded-xl2 py-3 text-sm font-semibold transition-all duration-300 ${
                    plan.featured
                      ? 'btn-gradient text-white shadow-glow'
                      : 'glass text-white hover:bg-white/[0.08]'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
