'use client'

import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const destinations = [
  {
    name: 'Ghana',
    flag: '🇬🇭',
    image: '/dest-ghana.png',
    description: 'Experience the warmth of West Africa',
    price: 'From $899',
  },
  {
    name: 'United States',
    flag: '🇺🇸',
    image: '/dest-newyork.png',
    description: 'Discover the land of opportunity',
    price: 'From $1,299',
  },
  {
    name: 'Dubai',
    flag: '🇦🇪',
    image: '/dest-dubai.png',
    description: 'Luxury in the desert paradise',
    price: 'From $1,499',
  },
  {
    name: 'Europe',
    flag: '🇪🇺',
    image: '/dest-europe.png',
    description: 'Romantic European adventures',
    price: 'From $1,199',
  },
  {
    name: 'South Africa',
    flag: '🇿🇦',
    image: '/dest-southafrica.png',
    description: 'Wildlife and natural wonders',
    price: 'From $1,099',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function DestinationsSection() {
  return (
    <section id="destinations" className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#faf7f2' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Popular Destinations
          </h2>
          <div className="w-20 h-1 mx-auto mb-6 rounded-full" style={{ backgroundColor: '#c8a951' }} />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore the world&apos;s most captivating destinations with our expert guidance
          </p>
        </motion.div>

        {/* Destination Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {destinations.map((dest) => (
            <motion.div key={dest.name} variants={cardVariants}>
              <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white group">
                <CardContent className="p-0 relative">
                  {/* Image Container */}
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {/* Content Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="w-4 h-4 text-white/70" />
                        <span className="text-white/70 text-sm">{dest.flag} {dest.name}</span>
                      </div>
                      <h3 className="text-white text-2xl font-bold mb-1">{dest.name}</h3>
                      <p className="text-white/90 text-sm mb-3">{dest.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold" style={{ color: '#c8a951' }}>
                          {dest.price}
                        </span>
                        <Button
                          size="sm"
                          className="rounded-full text-xs font-semibold px-5 border-0 hover:opacity-90 transition-opacity"
                          style={{ backgroundColor: '#c8a951', color: '#0a1628' }}
                        >
                          Explore
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Button
            variant="outline"
            className="rounded-full px-8 py-2 text-sm font-semibold border-2 hover:bg-transparent transition-all duration-300"
            style={{ borderColor: '#c8a951', color: '#c8a951' }}
          >
            View All Destinations
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
