import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Reveal from './Reveal.jsx'

const FAQS = [
  {
    q: 'What services do you provide?',
    a: 'We offer UI/UX design, web and mobile development, cloud infrastructure, AI integration, and analytics — everything needed to design, build, and scale a digital product.',
  },
  {
    q: 'How long does a project take?',
    a: 'Most projects take 4–12 weeks depending on scope. During our kickoff call we\u2019ll map out a timeline with clear milestones so you always know what\u2019s next.',
  },
  {
    q: 'Do you offer support?',
    a: 'Yes — every plan includes ongoing support, and Professional and Enterprise plans include priority and 24/7 support respectively.',
  },
  {
    q: 'Can I upgrade my plan?',
    a: 'Absolutely. You can upgrade or downgrade at any time from your dashboard, and we\u2019ll prorate the difference automatically.',
  },
]

function FAQItem({ item, isOpen, onClick }) {
  return (
    <div className="glass overflow-hidden rounded-xl2">
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-display text-sm font-semibold text-white sm:text-base">{item.q}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5"
        >
          <ChevronDown size={16} className="text-secondary" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm leading-relaxed text-slate-250/70">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">FAQ</span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently asked <span className="text-gradient">questions</span>
          </h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {FAQS.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.06}>
              <FAQItem
                item={item}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
