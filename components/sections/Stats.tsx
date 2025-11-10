'use client'

import React, { useRef } from 'react'
import Image from 'next/image'
import Gradient from '@/components/ui/Gradient'
import { useParallax } from '@/hooks/useParallax'

interface StatsProps {
  backgroundImage?: string
}

export default function Stats({ backgroundImage }: StatsProps = {}) {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useParallax(backgroundRef, { speed: 0.3, direction: 'down' })
  const stats = [
    { value: '1B+', label: 'Memory nodes stored', color: '#37D7FA' },
    { value: '50k+', label: 'SDK downloads a month', color: '#4B72FE' },
    { value: '10k+', label: 'Active AI agents', color: '#FF8DF2' },
  ]

  return (
    <section className="relative py-32 bg-light-100 overflow-hidden">
      {backgroundImage ? (
        <div ref={backgroundRef} className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-light-50/85 via-light-100/75 to-light-200/85 z-10" />
          <Image
            src={backgroundImage}
            alt="Stats background"
            fill
            className="object-cover"
            quality={90}
          />
        </div>
      ) : (
        <div className="absolute inset-0">
          <Gradient className="absolute inset-0 opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-br from-light-50 via-light-100 to-light-200 opacity-60" />
        </div>
      )}
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The only end-to-end platform for continuous learning AI agents
          </h2>
        </div>

        <div className="mb-16 bg-light-50 rounded-2xl p-8 border border-light-200 overflow-hidden">
          <div className="w-full max-w-4xl mx-auto">
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-light-50 rounded-2xl p-8 border border-light-200 text-center relative overflow-hidden group backdrop-blur-sm"
            >
              <div
                className="text-5xl font-bold mb-4"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-foreground/70">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-light-50 rounded-2xl p-8 border border-light-200 overflow-hidden flex justify-center">
          <div className="w-full max-w-xs">
          </div>
        </div>
      </div>
    </section>
  )
}
