export default function Logo({ className = '' }) {
  return (
    <a href="#home" className={`flex items-center gap-2.5 group ${className}`} aria-label="Nexora home">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl2 bg-gradient-to-br from-primary to-secondary shadow-glow transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-0 rounded-xl2 bg-gradient-to-br from-primary to-secondary blur-md opacity-60" />
        <svg viewBox="0 0 24 24" className="relative h-5 w-5 text-white" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4L12 20L20 4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 4L12 12L16 4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
        </svg>
      </span>
      <span className="font-display text-xl font-semibold tracking-tight text-white">
        Nexora
      </span>
    </a>
  )
}
