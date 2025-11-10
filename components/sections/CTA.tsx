'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import Gradient from '@/components/ui/Gradient'
import { useParallax } from '@/hooks/useParallax'

interface CTAProps {
  backgroundImage?: string
}

export default function CTA({ backgroundImage }: CTAProps = {}) {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useParallax(backgroundRef, { speed: 0.3, direction: 'down' })
  return (
    <section className="relative py-32 bg-light-50 overflow-hidden">
      {backgroundImage ? (
        <div ref={backgroundRef} className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-light-50/85 via-light-100/75 to-light-50/85 z-10" />
          <Image
            src={backgroundImage}
            alt="CTA background"
            fill
            className="object-cover"
            quality={90}
          />
        </div>
      ) : (
        <>
          <div className="absolute inset-0">
            <Gradient className="absolute inset-0 opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-br from-light-50 via-light-100 to-light-50" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <div className="w-full max-w-xl opacity-20">
            </div>
          </div>
        </>
      )}
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bring true memory to your AI systems
          </h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Start building AI agents that remember, learn, and improve from every interaction.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-foreground text-background hover:bg-light-700 rounded-lg font-semibold transition-all duration-75">
              Download SDK
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-light-200 hover:border-foreground rounded-lg font-semibold transition-all duration-75">
              Book a Demo
          </button>
        </div>
          </div>
    </section>
  )
}
