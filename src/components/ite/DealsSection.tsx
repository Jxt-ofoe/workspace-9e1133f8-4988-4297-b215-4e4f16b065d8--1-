'use client'

import { motion } from 'framer-motion'
import { Star, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Deal {
  id: number
  title: string
  description: string
  price: string
  perPerson: string
  badge: string
  badgeVariant: 'gold' | 'blue' | 'purple'
}

const deals: Deal[] = [
  {
    id: 1,
    title: 'Accra to New York Special',
    description:
      'Round-trip flights + 5 nights hotel accommodation in Manhattan. Includes airport transfers and travel insurance.',
    price: '$1,899',
    perPerson: 'per person',
    badge: 'Best Seller',
    badgeVariant: 'gold',
  },
  {
    id: 2,
    title: 'Ghana Cultural Experience',
    description:
      '7-day guided tour of Accra, Cape Coast, Kumasi, and the Volta Region. Includes hotels, meals, and transportation.',
    price: '$1,299',
    perPerson: 'per person',
    badge: 'Popular',
    badgeVariant: 'blue',
  },
  {
    id: 3,
    title: 'Dubai Luxury Escape',
    description:
      '5 nights in a 5-star Dubai hotel with desert safari, city tour, and shopping mall visits. All-inclusive package.',
    price: '$2,499',
    perPerson: 'per person',
    badge: 'Premium',
    badgeVariant: 'purple',
  },
]

const badgeStyles: Record<string, string> = {
  gold: 'bg-[#C9A84C] text-white',
  blue: 'bg-blue-500 text-white',
  purple: 'bg-purple-500 text-white',
}

export default function DealsSection() {
  return (
    <section id="deals" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-4">
            Deals &amp; Travel Packages
          </h2>
          <div className="w-20 h-1 bg-[#C9A84C] mx-auto mb-6 rounded-full" />
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Exclusive offers and curated packages to make your dream trip a reality
          </p>
        </motion.div>

        {/* Deal Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal, index) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 border-t-4 border-t-[#C9A84C] group"
            >
              {/* Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${badgeStyles[deal.badgeVariant]}`}
                >
                  <Star className="w-3 h-3 fill-current" />
                  {deal.badge}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-6 pt-8">
                <h3 className="text-xl font-bold text-[#0a1628] mb-3 pr-24">
                  {deal.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {deal.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-gray-500">From</span>
                    <span className="text-3xl font-bold text-[#C9A84C]">
                      {deal.price}
                    </span>
                  </div>
                  <span className="text-sm text-gray-400">{deal.perPerson}</span>
                </div>

                {/* CTA Button */}
                <Button className="w-full bg-[#0a1628] hover:bg-[#1a2d4a] text-white font-semibold transition-all duration-300 group-hover:bg-[#C9A84C] group-hover:text-[#0a1628]">
                  Book This Package
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Packages Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[#C9A84C] font-semibold text-lg hover:text-[#b8943f] transition-colors duration-200 group"
          >
            View All Packages
            <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
