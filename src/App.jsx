import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import HowItWorks from './components/HowItWorks'
import Product from './components/Product'
import Security from './components/Security'
import ForLawyers from './components/ForLawyers'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Product />
        <Security />
        <ForLawyers />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
