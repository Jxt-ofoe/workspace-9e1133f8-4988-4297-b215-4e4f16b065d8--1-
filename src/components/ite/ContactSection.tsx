'use client'

import { useState, type FormEvent } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  Clock,
  Facebook,
  Send,
} from 'lucide-react'
import { toast } from 'sonner'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: 'Horizon Plaza, 60 Liberation Road, Airport City, Accra, Ghana',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+233 302 823536',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'reservations@flyite.com',
  },
  {
    icon: Globe,
    label: 'Website',
    value: 'www.flyite.com',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 2:00 PM',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    value: 'facebook.com/ite.reservations',
  },
]

const subjectOptions = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'flight', label: 'Flight Booking' },
  { value: 'hotel', label: 'Hotel Reservation' },
  { value: 'tour', label: 'Tour Package' },
  { value: 'visa', label: 'Visa Assistance' },
  { value: 'corporate', label: 'Corporate Travel' },
  { value: 'other', label: 'Other' },
]

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.subject) newErrors.subject = 'Please select a subject'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast.success('Message sent successfully!', {
      description: "Thank you for reaching out. We'll get back to you shortly.",
    })

    setFormData({
      fullName: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    })
    setErrors({})
    setIsSubmitting(false)
  }

  const handleChange = (
    field: string,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  return (
    <section id="contact" className="bg-[#faf7f2] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0a1f44] sm:text-4xl">
            Get In Touch
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#c8a951]" />
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            We&apos;d love to hear from you. Reach out to us for bookings,
            inquiries, or any travel assistance.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Column - Contact Info */}
          <div className="space-y-8">
            <div className="space-y-5">
              {contactInfo.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#c8a951]/10">
                      <Icon className="h-5 w-5 text-[#c8a951]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0a1f44]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm text-gray-600 leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-xl shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15885.78833508896!2d-0.1797!3d5.6037!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf90d1f5c4d3d1%3A0x5c5c5c5c5c5c5c5c!2sAirport%20City%2C%20Accra%2C%20Ghana!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ITE Location - Airport City, Accra, Ghana"
                className="w-full"
              />
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-sm font-semibold text-[#0a1f44]">
                    Full Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    className={`border-gray-300 focus:border-[#c8a951] focus:ring-[#c8a951]/20 ${
                      errors.fullName ? 'border-red-400' : ''
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-500">{errors.fullName}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-[#0a1f44]">
                    Email Address <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className={`border-gray-300 focus:border-[#c8a951] focus:ring-[#c8a951]/20 ${
                      errors.email ? 'border-red-400' : ''
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-semibold text-[#0a1f44]">
                    Phone Number <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className={`border-gray-300 focus:border-[#c8a951] focus:ring-[#c8a951]/20 ${
                      errors.phone ? 'border-red-400' : ''
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500">{errors.phone}</p>
                  )}
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-sm font-semibold text-[#0a1f44]">
                    Subject <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.subject}
                    onValueChange={(value) => handleChange('subject', value)}
                  >
                    <SelectTrigger
                      id="subject"
                      className={`border-gray-300 focus:border-[#c8a951] focus:ring-[#c8a951]/20 ${
                        errors.subject ? 'border-red-400' : ''
                      }`}
                    >
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjectOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.subject && (
                    <p className="text-xs text-red-500">{errors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-semibold text-[#0a1f44]">
                    Message <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Write your message here..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    className={`resize-none border-gray-300 focus:border-[#c8a951] focus:ring-[#c8a951]/20 ${
                      errors.message ? 'border-red-400' : ''
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#c8a951] px-8 py-3 font-semibold text-[#0a1f44] hover:bg-[#b8963f] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#0a1f44]/30 border-t-[#0a1f44]" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="h-4 w-4" />
                      Send Message
                    </span>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
