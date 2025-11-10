'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { useParallax } from '@/hooks/useParallax'

interface TestimonialsProps {
  backgroundImage?: string
}

export default function Testimonials({ backgroundImage }: TestimonialsProps = {}) {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useParallax(backgroundRef, { speed: 0.3, direction: 'down' })
  const testimonials = [
    {
      quote: 'LoopMind stands out as the premier solution for continuous learning memory in enterprise AI systems. Our agents now remember and improve from every interaction.',
      author: 'Dean Barr',
      role: 'Applied AI Lead and Data Scientist at Carlyle',
    },
    {
      quote: 'LoopMind gave us the memory infrastructure we needed to build production-ready AI agents that learn and adapt continuously.',
      author: 'Phil Mui',
      role: 'SVP of Technology, Head of Product & Engineering at Salesforce',
    },
    {
      quote: 'LoopMind\'s continuous learning memory has transformed how our AI agents operate, enabling them to get smarter with every interaction.',
      author: 'Yusuke Kaji',
      role: 'GM, AI for Business Dept. at Rakuten',
    },
  ]

  return (
    <section className="relative py-32 bg-light-100 overflow-hidden">
      {backgroundImage ? (
        <div ref={backgroundRef} className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-light-50/80 via-light-100/70 to-light-200/80 z-10" />
          <Image
            src={backgroundImage}
            alt="Testimonials background"
            fill
            className="object-cover"
            quality={90}
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-light-50 via-light-100 to-light-200 opacity-30" />
      )}
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trusted by leading AI teams
          </h2>
          <p className="text-foreground/70 text-lg">
            We've helped leading AI teams build agents that remember, learn, and improve from every interaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-light-50 rounded-2xl p-8 border border-light-200 shadow-md"
            >
              <div className="text-4xl text-foreground mb-4">"</div>
              <p className="text-foreground/80 mb-6 italic">{testimonial.quote}</p>
              <div>
                <div className="font-semibold">{testimonial.author}</div>
                <div className="text-foreground/60 text-sm">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
