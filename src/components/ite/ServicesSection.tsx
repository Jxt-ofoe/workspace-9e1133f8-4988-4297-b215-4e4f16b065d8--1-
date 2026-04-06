'use client'

import { Card, CardContent } from '@/components/ui/card'
import {
  Plane,
  Building2,
  MapPin,
  FileText,
  Shield,
  Briefcase,
  GraduationCap,
} from 'lucide-react'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const services = [
  {
    icon: Plane,
    title: 'Airline Ticketing',
    description:
      'International and domestic flight bookings with the best rates from major airlines worldwide.',
  },
  {
    icon: Building2,
    title: 'Hotel Reservations',
    description:
      'Premium hotel bookings across all budgets, from luxury resorts to comfortable business accommodations.',
  },
  {
    icon: MapPin,
    title: 'Tour Packages',
    description:
      'Curated tour packages to Ghana, USA, Europe, Dubai, South Africa, and more.',
  },
  {
    icon: FileText,
    title: 'Visa & Immigration Assistance',
    description:
      'Expert guidance through visa applications and immigration processes for all destinations.',
  },
  {
    icon: Shield,
    title: 'Travel Insurance',
    description:
      'Comprehensive travel insurance coverage for peace of mind on every journey.',
  },
  {
    icon: Briefcase,
    title: 'Corporate Travel',
    description:
      'Tailored corporate travel management solutions for businesses of all sizes.',
  },
  {
    icon: GraduationCap,
    title: 'Student & Exchange Programs',
    description:
      'Specialized travel support for students, exchange programs, and educational tours.',
  },
]

export default function ServicesSection() {
  const headerRef = useRef<HTMLDivElement>(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' })

  const gridRef = useRef<HTMLDivElement>(null)
  const isGridInView = useInView(gridRef, { once: true, margin: '-50px' })

  return (
    <section id="services" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="text-center mb-16"
          style={{
            opacity: isHeaderInView ? 1 : 0,
            transform: isHeaderInView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <h2
            className="text-3xl sm:text-4xl font-bold mb-4 inline-block"
            style={{ color: '#1a2744' }}
          >
            Our Services
          </h2>
          {/* Gold underline accent */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-1 rounded-full" style={{ backgroundColor: '#d4a853' }} />
          </div>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#4a5568' }}
          >
            Comprehensive travel solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={service.title}
                className="rounded-lg border-0 shadow-md hover:shadow-xl transition-shadow duration-300"
                style={{
                  opacity: isGridInView ? 1 : 0,
                  transform: isGridInView ? 'translateY(0)' : 'translateY(30px)',
                  transition: `all 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.1}s`,
                }}
              >
                <CardContent className="pt-8 pb-8 px-6 flex flex-col items-center text-center gap-4">
                  {/* Icon in gold circle */}
                  <div
                    className="flex items-center justify-center w-14 h-14 rounded-full shrink-0"
                    style={{ backgroundColor: 'rgba(212, 168, 83, 0.15)' }}
                  >
                    <Icon className="w-7 h-7" style={{ color: '#d4a853' }} strokeWidth={1.8} />
                  </div>
                  {/* Title */}
                  <h3
                    className="text-lg font-semibold leading-snug"
                    style={{ color: '#1a2744' }}
                  >
                    {service.title}
                  </h3>
                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: '#6b7280' }}
                  >
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
