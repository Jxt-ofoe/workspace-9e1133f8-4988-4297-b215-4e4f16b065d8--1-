'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, BadgeDollarSign, Globe, Headphones } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    icon: ShieldCheck,
    title: 'Integrity & Trust',
    description:
      'For over 30 years, we have built our reputation on transparency, honesty, and ethical business practices. Your trust is our most valued asset.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Competitive Prices',
    description:
      'We leverage our extensive network of airline and hotel partners to bring you the most competitive prices without compromising on quality or service.',
  },
  {
    icon: Globe,
    title: 'Local Expertise',
    description:
      'With offices in both New York and Accra, we offer unmatched local knowledge and on-the-ground support in both Ghana and the United States.',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    description:
      'Our dedicated team is available around the clock to assist you before, during, and after your trip. We\'re just a call away.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{ backgroundColor: '#0a1628' }}
    >
      {/* Subtle decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left gold gradient accent */}
        <div
          className="absolute -top-40 -left-40 w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#c8a951' }}
        />
        {/* Bottom-right gold gradient accent */}
        <div
          className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#c8a951' }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #c8a951 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Choose International Travel Exchange?
          </h2>
          <div className="w-20 h-1 mx-auto mb-6 rounded-full" style={{ backgroundColor: '#c8a951' }} />
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            What sets us apart from the rest
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div key={feature.title} variants={cardVariants}>
                <Card className="h-full border-0 bg-white/[0.04] backdrop-blur-sm hover:bg-white/[0.08] transition-all duration-300 group relative overflow-hidden">
                  {/* Gold accent line on top */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{
                      background: 'linear-gradient(90deg, transparent, #c8a951, transparent)',
                    }}
                  />
                  <CardContent className="p-8 flex gap-5">
                    {/* Icon */}
                    <div
                      className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(200, 169, 81, 0.15)' }}
                    >
                      <Icon className="w-7 h-7" style={{ color: '#c8a951' }} />
                    </div>

                    {/* Content */}
                    <div>
                      <h3
                        className="text-xl font-bold mb-2"
                        style={{ color: '#c8a951' }}
                      >
                        {feature.title}
                      </h3>
                      <p className="text-white/80 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom gold decorative divider */}
        <motion.div
          className="mt-16 flex items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="h-[1px] w-16 sm:w-24" style={{ backgroundColor: 'rgba(200, 169, 81, 0.3)' }} />
          <div
            className="w-2 h-2 rotate-45"
            style={{ backgroundColor: '#c8a951' }}
          />
          <div className="h-[1px] w-16 sm:w-24" style={{ backgroundColor: 'rgba(200, 169, 81, 0.3)' }} />
        </motion.div>
      </div>
    </section>
  )
}
