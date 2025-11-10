'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import { useParallax } from '@/hooks/useParallax'

interface DiagramProps {
  backgroundImage?: string
}

export default function Diagram({ backgroundImage }: DiagramProps = {}) {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useParallax(backgroundRef, { speed: 0.3, direction: 'down' })

  return (
    <section className="relative py-32 bg-light-100 overflow-hidden">
      {backgroundImage && (
        <div ref={backgroundRef} className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-light-200/80 via-light-300/70 to-light-200/80 z-10" />
          <Image
            src={backgroundImage}
            alt="Diagram background"
            fill
            className="object-cover"
            quality={90}
          />
        </div>
      )}
      {!backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-light-200 via-light-300 to-light-200 opacity-30" />
      )}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Watch your AI remember
          </h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-3xl mx-auto">
            Continuous learning memory fabric that enables AI agents to remember, learn, and improve from every interaction. Built for the next generation of intelligent systems.
          </p>
          
          <div className="relative mt-16">
            <div className="relative h-[600px] bg-light-200 rounded-2xl border border-light-300 overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-light-200 via-light-300 to-light-200 opacity-50" />
              <div className="relative w-full h-full flex items-center justify-center">
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
