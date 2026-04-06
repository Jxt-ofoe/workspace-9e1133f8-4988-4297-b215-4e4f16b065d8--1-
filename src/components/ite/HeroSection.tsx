'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Search,
  Plane,
  Building2,
  MapPin,
  Users,
  Calendar,
} from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const tabs = [
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'hotels', label: 'Hotels', icon: Building2 },
  { id: 'packages', label: 'Packages', icon: MapPin },
] as const;

type TabId = (typeof tabs)[number]['id'];

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<TabId>('flights');

  const fadeInUp = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, delay, ease: 'easeOut' },
  });

  const slideUp = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, delay: 0.8, ease: 'easeOut' },
  };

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
            >
              Book Your Trip Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/60 text-white font-semibold px-8 py-6 text-base rounded-lg hover:bg-white/10 hover:text-white hover:border-white transition-all duration-300"
              onClick={() => onNavigate('destinations')}
            >
              Explore Destinations
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Search Form */}
      <motion.div
        {...slideUp}
        className="absolute bottom-0 left-0 right-0 z-10 px-4 md:px-8 lg:px-12 pb-6 md:pb-8"
      >
        <div className="mx-auto max-w-6xl rounded-xl bg-white/95 backdrop-blur-md shadow-2xl border border-white/50 overflow-hidden">
          {/* Tab Switcher */}
          <div className="flex border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-200 border-b-2 ${
                    isActive
                      ? 'border-[#D4AF37] text-[#0a1628]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Form Content */}
          <div className="p-4 md:p-6">
            {activeTab === 'flights' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* From */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    From
                  </Label>
                  <div className="relative">
                    <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Departure city"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* To */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    To
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Destination city"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Departure Date */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Departure
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Return Date */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Return
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Passengers */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Passengers
                  </Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <select className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 pl-9 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/20 focus-visible:border-[#D4AF37] transition-colors">
                      {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Passenger' : 'Passengers'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Class */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Class
                  </Label>
                  <div className="relative">
                    <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <select className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 pl-9 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/20 focus-visible:border-[#D4AF37] transition-colors">
                      <option value="economy">Economy</option>
                      <option value="business">Business</option>
                      <option value="first">First Class</option>
                    </select>
                  </div>
                </div>

                {/* Search Button */}
                <div className="sm:col-span-2 flex items-end">
                  <Button
                    className="w-full h-10 bg-[#D4AF37] text-[#0a1628] font-semibold rounded-lg hover:bg-[#c4a030] transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/20"
                  >
                    <Search className="mr-2 h-4 w-4" />
                    Search Flights
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'hotels' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Destination */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Destination
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="City or hotel name"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Check-in */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Check-in
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Check-out */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Check-out
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Guests & Rooms */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Guests & Rooms
                  </Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <select className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 pl-9 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/20 focus-visible:border-[#D4AF37] transition-colors">
                      <option>1 Guest, 1 Room</option>
                      <option>2 Guests, 1 Room</option>
                      <option>3 Guests, 2 Rooms</option>
                      <option>4 Guests, 2 Rooms</option>
                      <option>5+ Guests, 3 Rooms</option>
                    </select>
                  </div>
                </div>

                {/* Search Button */}
                <div className="sm:col-span-2 lg:col-span-4 flex items-end">
                  <Button
                    className="w-full sm:w-auto sm:min-w-[200px] h-10 bg-[#D4AF37] text-[#0a1628] font-semibold rounded-lg hover:bg-[#c4a030] transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/20"
                  >
                    <Search className="mr-2 h-4 w-4" />
                    Search Hotels
                  </Button>
                </div>
              </div>
            )}

            {activeTab === 'packages' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Destination */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Destination
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Where to?"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Travel Date */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Travel Date
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="date"
                      className="pl-9 h-10 rounded-lg border-gray-200 focus:border-[#D4AF37] focus:ring-[#D4AF37]/20"
                    />
                  </div>
                </div>

                {/* Duration */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <select className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 pl-9 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/20 focus-visible:border-[#D4AF37] transition-colors">
                      <option>3 - 5 Days</option>
                      <option>5 - 7 Days</option>
                      <option>7 - 10 Days</option>
                      <option>10 - 14 Days</option>
                      <option>14+ Days</option>
                    </select>
                  </div>
                </div>

                {/* Budget */}
                <div className="space-y-1.5">
                  <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Budget
                  </Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <select className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 pl-9 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]/20 focus-visible:border-[#D4AF37] transition-colors">
                      <option>Budget ($500 - $1,000)</option>
                      <option>Standard ($1,000 - $2,500)</option>
                      <option>Premium ($2,500 - $5,000)</option>
                      <option>Luxury ($5,000+)</option>
                    </select>
                  </div>
                </div>

                {/* Search Button */}
                <div className="sm:col-span-2 lg:col-span-4 flex items-end">
                  <Button
                    className="w-full sm:w-auto sm:min-w-[200px] h-10 bg-[#D4AF37] text-[#0a1628] font-semibold rounded-lg hover:bg-[#c4a030] transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/20"
                  >
                    <Search className="mr-2 h-4 w-4" />
                    Search Packages
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
