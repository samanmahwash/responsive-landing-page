import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustedCompanies from './components/TrustedCompanies.jsx'
import Services from './components/Services.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Pricing from './components/Pricing.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-base font-body text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustedCompanies />
        <Services />
        <WhyChooseUs />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
