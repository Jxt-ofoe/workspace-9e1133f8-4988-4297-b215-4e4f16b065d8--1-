'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const fadeInUp = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, delay, ease: 'easeOut' },
  });

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-bg.png"
          alt="Travel destinations"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Dark Overlay */}
      <div className="hero-overlay absolute inset-0 bg-gradient-to-r from-[#0a1628]/90 via-[#0a1628]/60 to-transparent" />

      {/* Floating Badge - Since 1992 */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute top-24 left-6 md:top-28 md:left-10 z-10"
      >
        <div className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-[#D4AF37]/40 px-4 py-2">
          <div className="h-2 w-2 rounded-full bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-sm font-semibold tracking-wide">
            Since 1992
          </span>
        </div>
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center px-6 md:px-12 lg:px-20">
        <div className="max-w-3xl">
          {/* Headline */}
          <motion.h1
            {...fadeInUp(0.2)}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight"
          >
            Worry-Free Travel{' '}
            <span className="text-[#D4AF37]">Since 1992</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            {...fadeInUp(0.4)}
            className="mt-6 text-lg md:text-xl text-white/80 max-w-xl leading-relaxed"
          >
            Your partner in worry-free travel. Serving you with{' '}
            <span className="font-semibold text-white">INTEGRITY</span>,{' '}
            <span className="font-semibold text-white">TRUST</span> and{' '}
            <span className="font-semibold text-white">EXCELLENCE</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...fadeInUp(0.6)}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button
              size="lg"
              className="bg-[#D4AF37] text-[#0a1628] font-semibold px-8 py-6 text-base hover:bg-[#c4a030] rounded-lg shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#D4AF37]/30 hover:scale-105"
              onClick={() => alert('Booking functionality coming soon!')}
            >
              Book Your Trip Now
            </Button>
            <Button
              size="lg"
              className="border-2 border-[#D4AF37] text-[#D4AF37] bg-white font-semibold px-8 py-6 text-base rounded-lg hover:bg-[#D4AF37] hover:text-[#0a1628] hover:border-[#D4AF37] transition-all duration-300"
              onClick={() => onNavigate('destinations')}
            >
              Explore Destinations
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
