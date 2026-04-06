'use client'

import { useState } from 'react'
import {
  Plane,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Send,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface FooterProps {
  onNavigate: (sectionId: string) => void
}

const quickLinks = [
  { label: 'Home', id: 'hero' },
  { label: 'About Us', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Destinations', id: 'destinations' },
  { label: 'Deals & Packages', id: 'deals' },
  { label: 'Contact', id: 'contact' },
  { label: 'Blog', id: 'blog' },
]

const services = [
  'Airline Ticketing',
  'Hotel Reservations',
  'Tour Packages',
  'Visa Assistance',
  'Travel Insurance',
  'Corporate Travel',
]

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/ite.reservations', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
]

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    setEmail('')
  }

  return (
    <footer className="bg-[#0a1628] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: About ITE */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#C9A84C] flex items-center justify-center">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-[#C9A84C]">ITE</span>
            </div>
            <p className="text-[#C9A84C] font-medium mb-3 text-sm">
              Your partner in worry-free travel
            </p>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              International Travel Exchange provides world-class travel services,
              connecting you to destinations across the globe with unbeatable
              prices and exceptional customer care.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-[#C9A84C]/20 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-gray-400 hover:text-[#C9A84C] transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => onNavigate('services')}
                    className="text-gray-400 hover:text-[#C9A84C] transition-colors duration-200 text-sm"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-5">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  Horizon Plaza, 60 Liberation Road, Airport City, Accra, Ghana
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  +233 302 823 536
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  reservations@flyite.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="w-4 h-4 text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  www.flyite.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">
                  Mon - Fri: 8:00 AM - 6:00 PM
                </span>
              </li>
            </ul>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-3">
                Subscribe to our newsletter
              </p>
              <form
                onSubmit={handleSubscribe}
                className="flex gap-2"
              >
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-white/10 border-[#C9A84C]/40 text-white placeholder:text-gray-500 text-sm h-9 focus:border-[#C9A84C]"
                />
                <Button
                  type="submit"
                  size="sm"
                  className="shrink-0 bg-transparent border border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C] hover:text-white transition-all duration-300 h-9 px-3"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#C9A84C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2026 International Travel Exchange Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-gray-400 hover:text-[#C9A84C] transition-colors duration-200 text-sm"
              >
                Privacy Policy
              </a>
              <span className="text-gray-600">|</span>
              <a
                href="#"
                className="text-gray-400 hover:text-[#C9A84C] transition-colors duration-200 text-sm"
              >
                Terms of Service
              </a>
              <span className="text-gray-600">|</span>
              <a
                href="#"
                className="text-gray-400 hover:text-[#C9A84C] transition-colors duration-200 text-sm"
              >
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
