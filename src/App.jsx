import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Navbar from './components/layout/Navbar'
import Services from './components/sections/Services'
import Hero from './components/sections/Hero'
import Products from './components/sections/Products'
import Procurement from './components/sections/Procurement'
import ProcurementBenefits from './components/sections/ProcurementBenefits'
import Compliance from './components/sections/Compliance'
import Documentation from './components/sections/Documentation'
import QualityAssurance from './components/sections/QualityAssurance'
import SupplyChain from './components/sections/SupplyChain'
import GlobalNetwork from './components/sections/GlobalNetwork'
import TradeProcess from './components/sections/TradeProcess'
import Warehousing from './components/sections/Warehousing'

import WhyNeon from './components/sections/WhyNeon'

import Testimonials from './components/sections/Testimonials'
import EnquiryCTA from './components/sections/BusinessEnquiry'
import Footer from './components/layout/Footer'
import AboutNeon from './components/sections/AboutNeon'


function App() {
  useEffect(() => {
    const noop = () => { }
    document.addEventListener('touchstart', noop, { passive: true })
    return () => document.removeEventListener('touchstart', noop)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <Procurement />
      <ProcurementBenefits />
      <Documentation />
      <Compliance />
      <QualityAssurance />
      <SupplyChain />
      <TradeProcess />
      <Warehousing />
      <GlobalNetwork />
      <AboutNeon />
      <WhyNeon />

      <Testimonials />
      <EnquiryCTA />
      <Footer />
    </MotionConfig>
  )
}

export default App
