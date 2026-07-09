import { motion } from 'framer-motion'
import { ArrowRight, PlayCircle, TrendingUp, Zap, Users } from 'lucide-react'

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  top: Math.random() * 100,
  left: Math.random() * 100,
  size: 2 + Math.random() * 3,
  delay: Math.random() * 6,
  duration: 5 + Math.random() * 6,
}))

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
      {/* Animated gradient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-primary/30 blur-[100px] animate-blob" />
        <div className="absolute right-0 top-40 h-[28rem] w-[28rem] rounded-full bg-secondary/20 blur-[110px] animate-blob-delayed" />
        <div className="absolute left-1/3 bottom-0 h-72 w-72 rounded-full bg-primary/20 blur-[100px] animate-blob" />

        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-full bg-white/30"
            style={{
              top: `${p.top}%`,
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animation: `float ${p.duration}s ease-in-out infinite`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-secondary"
          >
            <Zap size={14} className="text-secondary" />
            Trusted by 4,000+ growing teams
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Build Better{' '}
            <span className="text-gradient">Digital Experiences</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-250/80 sm:text-lg"
          >
            We create modern web applications, intuitive user interfaces, and scalable
            digital products that help businesses grow faster.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <button className="btn-gradient inline-flex items-center justify-center gap-2 rounded-xl2 px-7 py-3.5 text-sm font-semibold text-white shadow-glow">
              Get Started
              <ArrowRight size={16} />
            </button>
            <button className="glass inline-flex items-center justify-center gap-2 rounded-xl2 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]">
              <PlayCircle size={18} />
              Learn More
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex items-center gap-8"
          >
            {[
              ['98%', 'Client satisfaction'],
              ['4,000+', 'Projects delivered'],
              ['24/7', 'Global support'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl font-bold text-white">{value}</p>
                <p className="text-xs text-slate-250/70">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: abstract dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden max-w-lg lg:block"
        >
          <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-primary/30 to-secondary/20 blur-3xl" />

          {/* Main dashboard glass panel */}
          <div className="glass-strong animate-float rounded-xl3 p-6 shadow-glass">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-250/60">Overview</p>
                <p className="font-display text-lg font-semibold">Growth Analytics</p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl2 bg-gradient-to-br from-primary to-secondary">
                <TrendingUp size={16} className="text-white" />
              </span>
            </div>

            {/* Fake bar chart */}
            <div className="mb-5 flex h-32 items-end gap-2">
              {[40, 65, 45, 80, 55, 95, 70].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-primary/70 to-secondary/70"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="flex items-center justify-between rounded-xl2 bg-white/5 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/20">
                  <Users size={14} className="text-secondary" />
                </span>
                <div>
                  <p className="text-xs text-slate-250/60">Active users</p>
                  <p className="text-sm font-semibold text-white">12,480</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-secondary">+18.2%</span>
            </div>
          </div>

          {/* Floating card 1 */}
          <div className="glass animate-float-delayed absolute -left-10 top-8 w-40 rounded-xl2 p-4 shadow-glass">
            <p className="text-xs text-slate-250/60">Conversion</p>
            <p className="font-display text-xl font-bold text-white">64.8%</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-primary to-secondary" />
            </div>
          </div>

          {/* Floating card 2 */}
          <div className="glass animate-float-slow absolute -bottom-8 -right-6 w-44 rounded-xl2 p-4 shadow-glass">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-secondary animate-pulse-glow" />
              <p className="text-xs text-slate-250/70">Deployed successfully</p>
            </div>
            <p className="mt-1 font-display text-sm font-semibold text-white">v2.4.0 · production</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
