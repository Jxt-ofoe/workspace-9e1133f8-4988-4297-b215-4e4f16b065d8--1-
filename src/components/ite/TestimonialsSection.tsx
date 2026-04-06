'use client'

import { useState, useEffect, useCallback } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'Kwame Asante',
    location: 'Accra, Ghana',
    text: 'ITE made my trip to New York absolutely seamless. From visa assistance to hotel booking, everything was handled professionally. I couldn\'t have asked for a better travel partner!',
    rating: 5,
  },
  {
    name: 'Sarah Johnson',
    location: 'New York, USA',
    text: 'As a corporate traveler, I rely on ITE for all my business trips between Accra and New York. Their 24/7 support and competitive pricing are unmatched.',
    rating: 5,
  },
  {
    name: 'Ama Mensah',
    location: 'Kumasi, Ghana',
    text: 'Our family vacation to Dubai was a dream come true, thanks to ITE. The tour package was well-organized and the hotels were fantastic. Highly recommend!',
    rating: 5,
  },
  {
    name: 'David Osei',
    location: 'London, UK',
    text: 'I\'ve used ITE for both business and leisure travel for over 10 years. Their consistency, reliability, and personal touch keep me coming back every time.',
    rating: 5,
  },
  {
    name: 'Fatima Alhassan',
    location: 'Tamale, Ghana',
    text: 'The student exchange program support from ITE was incredible. They guided me through every step of the process and made studying abroad stress-free.',
    rating: 5,
  },
]

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
}

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const goToNext = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  const goToPrev = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [])

  const goToIndex = useCallback((index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }, [currentIndex])

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(goToNext, 5000)
    return () => clearInterval(interval)
  }, [isPaused, goToNext])

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section id="testimonials" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#0a1f44] sm:text-4xl">
            What Our Travelers Say
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#c8a951]" />
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Real stories from real travelers who trusted us with their journeys
          </p>
        </div>

        {/* Carousel */}
        <div
          className="relative mx-auto max-w-4xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative overflow-hidden rounded-2xl">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                }}
              >
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-8 sm:p-12">
                    {/* Quote icon */}
                    <div className="mb-6 flex justify-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#c8a951]/10">
                        <Quote className="h-7 w-7 text-[#c8a951]" />
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="mb-6 flex justify-center gap-1">
                      {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-5 w-5 fill-[#c8a951] text-[#c8a951]"
                        />
                      ))}
                    </div>

                    {/* Quote text */}
                    <p className="mb-8 text-center text-lg leading-relaxed text-gray-700 italic">
                      &ldquo;{currentTestimonial.text}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="text-center">
                      <p className="text-lg font-bold text-[#0a1f44]">
                        {currentTestimonial.name}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        {currentTestimonial.location}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <Button
            variant="outline"
            size="icon"
            onClick={goToPrev}
            className="absolute -left-4 top-1/2 z-10 h-10 w-10 -translate-y-1/2 rounded-full border-gray-300 bg-white shadow-md transition-all hover:bg-white hover:shadow-lg sm:-left-6 sm:h-12 sm:w-12"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={goToNext}
            className="absolute -right-4 top-1/2 z-10 h-10 w-10 -translate-y-1/2 rounded-full border-gray-300 bg-white shadow-md transition-all hover:bg-white hover:shadow-lg sm:-right-6 sm:h-12 sm:w-12"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5 text-gray-700" />
          </Button>
        </div>

        {/* Dot indicators */}
        <div className="mt-8 flex justify-center gap-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 bg-[#c8a951]'
                  : 'w-3 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
