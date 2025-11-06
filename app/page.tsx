import Hero from '@/components/sections/Hero'
import Diagram from '@/components/sections/Diagram'
import Stats from '@/components/sections/Stats'
import Features from '@/components/sections/Features'
import Testimonials from '@/components/sections/Testimonials'
import CTA from '@/components/sections/CTA'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-50">
      <Navbar />
      <Hero />
      <Diagram />
      <Stats />
      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}

