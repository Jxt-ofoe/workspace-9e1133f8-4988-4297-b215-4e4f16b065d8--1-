'use client'

import { useState, useCallback, useEffect } from 'react'
import Navbar from '@/components/ite/Navbar'
import HeroSection from '@/components/ite/HeroSection'
import AboutSection from '@/components/ite/AboutSection'
import ServicesSection from '@/components/ite/ServicesSection'
import DestinationsSection from '@/components/ite/DestinationsSection'
import WhyChooseUsSection from '@/components/ite/WhyChooseUsSection'
import TestimonialsSection from '@/components/ite/TestimonialsSection'
import DealsSection from '@/components/ite/DealsSection'
import ContactSection from '@/components/ite/ContactSection'
import Footer from '@/components/ite/Footer'
import WhatsAppButton from '@/components/ite/WhatsAppButton'

export default function Home() {
  const [activeSection, setActiveSection] = useState('home')

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'home' || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setActiveSection('home')
      return
    }

    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80 // Account for sticky navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      })
      setActiveSection(sectionId)
    }
  }, [])

  // Intersection observer to track active section
  useEffect(() => {
    const sections = [
      'home',
      'about',
      'services',
      'destinations',
      'deals',
      'why-choose-us',
      'testimonials',
      'contact',
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1,
      }
    )

    // Observe the hero section (home)
    const heroEl = document.getElementById('hero')
    if (heroEl) observer.observe(heroEl)

    sections.forEach((id) => {
      if (id !== 'home') {
        const el = document.getElementById(id)
        if (el) observer.observe(el)
      }
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main className="flex-1">
        <div id="hero">
          <HeroSection onNavigate={handleNavigate} />
        </div>
        <AboutSection />
        <ServicesSection />
        <DestinationsSection />
        <DealsSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer onNavigate={handleNavigate} />
      <WhatsAppButton />
    </div>
  )
}
