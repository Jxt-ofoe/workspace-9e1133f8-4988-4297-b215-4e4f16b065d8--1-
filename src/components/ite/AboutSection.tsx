'use client'

import Image from 'next/image'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { number: '30+', label: 'Years Experience' },
  { number: '50,000+', label: 'Happy Travelers' },
  { number: '100+', label: 'Destinations' },
  { number: '2', label: 'Office Locations' },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const imageRef = useRef<HTMLDivElement>(null)
  const isImageInView = useInView(imageRef, { once: true, margin: '-100px' })

  const statsRef = useRef<HTMLDivElement>(null)
  const isStatsInView = useInView(statsRef, { once: true, margin: '-50px' })

  return (
    <section id="about" className="py-20 md:py-28" style={{ backgroundColor: '#faf7f2' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div
            ref={imageRef}
            className="relative"
            style={{
              opacity: isImageInView ? 1 : 0,
              transform: isImageInView ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/about-image.png"
                alt="ITE Travel Agency Team"
                width={1344}
                height={768}
                className="w-full h-auto object-cover"
                priority={false}
              />
            </div>
            {/* Decorative accent */}
            <div
              className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 -z-10"
              style={{ borderColor: '#d4a853' }}
            />
          </div>

          {/* Right: Text Content */}
          <div
            ref={sectionRef}
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
            }}
          >
            {/* Gold badge */}
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider uppercase mb-6"
              style={{
                backgroundColor: 'rgba(212, 168, 83, 0.15)',
                color: '#b8941f',
              }}
            >
              About Us
            </span>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight" style={{ color: '#1a2744' }}>
              Your Trusted Travel Partner{' '}
              <span style={{ color: '#d4a853' }}>Since 1992</span>
            </h2>

            {/* Body paragraphs */}
            <div className="space-y-4 mb-10">
              <p className="text-base leading-relaxed" style={{ color: '#4a5568' }}>
                International Travel Exchange (ITE) is a premier travel agency with offices in New
                York and Accra, Ghana. Founded in 1992, we have spent over three decades perfecting
                the art of worry-free travel.
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#4a5568' }}>
                Our team of experienced travel consultants combines deep local expertise in Ghana with
                strong international connections, particularly in the United States. Whether you&apos;re
                planning a business trip to New York, a family vacation to Dubai, or a cultural tour of
                Ghana, we have the knowledge and partnerships to make it happen seamlessly.
              </p>
            </div>

            {/* Key Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-4 text-center shadow-md"
                  style={{
                    backgroundColor: '#ffffff',
                    opacity: isStatsInView ? 1 : 0,
                    transform: isStatsInView ? 'translateY(0)' : 'translateY(20px)',
                    transition: `all 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.1}s`,
                  }}
                >
                  <div className="text-2xl sm:text-3xl font-bold" style={{ color: '#d4a853' }}>
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm mt-1 font-medium" style={{ color: '#1a2744' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
