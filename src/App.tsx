import { useCallback, useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import DemoBanner from './components/ui/DemoBanner'
import Preloader from './components/ui/Preloader'
import ScrollToTop from './components/ui/ScrollToTop'
import Marquee from './components/ui/Marquee'
import BookingModal from './components/ui/BookingModal'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Plans from './components/sections/Plans'
import Trainers from './components/sections/Trainers'
import Schedule from './components/sections/Schedule'
import Transformations from './components/sections/Transformations'
import Testimonials from './components/sections/Testimonials'
import BmiCalculator from './components/sections/BmiCalculator'
import Contact from './components/sections/Contact'
import Faq from './components/sections/Faq'
import { useScrollReveal } from './hooks/useScrollReveal'
import { usePath } from './hooks/usePath'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'

export default function App() {
  const [bookingPlan, setBookingPlan] = useState<string | null>(null)
  const path = usePath()
  useScrollReveal()

  const openMembershipEnquiry = useCallback(() => {
    setBookingPlan('Membership enquiry')
  }, [])

  const closeBooking = useCallback(() => {
    setBookingPlan(null)
  }, [])

  if (path === '/privacy') {
    return <Privacy />
  }

  if (path === '/terms') {
    return <Terms />
  }

  return (
    <>
      <Preloader />
      <a className="skip-link" href={`${import.meta.env.BASE_URL}#main`}>
        Skip to content
      </a>

      <DemoBanner />

      <Navbar onJoin={openMembershipEnquiry} />

      <main id="main">
        <Hero onJoin={openMembershipEnquiry} />
        <Marquee />
        <About />
        <Services />
        <Plans />
        <Trainers onBook={(name) => setBookingPlan(`Personal training with ${name}`)} />
        <Schedule />
        <Transformations />
        <Testimonials />
        <BmiCalculator />
        <Contact />
        <Faq />
      </main>

      <Footer />
      <ScrollToTop />
      <BookingModal key={bookingPlan ?? 'closed'} plan={bookingPlan} onClose={closeBooking} />
    </>
  )
}
