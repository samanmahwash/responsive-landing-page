import Reveal from './Reveal.jsx'

const COMPANIES = ['Google', 'Microsoft', 'Spotify', 'Airbnb', 'Slack']

function LogoMark({ name }) {
  return (
    <span className="group flex shrink-0 items-center gap-2 px-8 text-xl font-display font-semibold tracking-tight text-slate-250/40 grayscale transition-all duration-300 hover:text-white hover:grayscale-0">
      {name}
    </span>
  )
}

export default function TrustedCompanies() {
  const loop = [...COMPANIES, ...COMPANIES]

  return (
    <section className="border-y border-white/[0.06] bg-white/[0.015] py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.2em] text-slate-250/50">
            Trusted by teams at industry-leading companies
          </p>
        </Reveal>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-base to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-base to-transparent" />

          <div className="flex w-max animate-marquee">
            {loop.map((name, i) => (
              <LogoMark key={`${name}-${i}`} name={name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
