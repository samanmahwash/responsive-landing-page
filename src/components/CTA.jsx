import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'

export default function CTA() {
  return (
    <section className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-xl3 px-8 py-16 text-center shadow-glow sm:px-16">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/30 blur-[100px] animate-blob" />
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-secondary/30 blur-[100px] animate-blob-delayed" />

            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Ready to Build Something <span className="text-gradient">Amazing?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-slate-250/75">
                Let\u2019s turn your idea into a polished, scalable product. Book a free consultation with
                our team today.
              </p>
              <button className="btn-gradient mt-9 inline-flex items-center gap-2 rounded-xl2 px-8 py-4 text-sm font-semibold text-white shadow-glow">
                Start Your Project
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
