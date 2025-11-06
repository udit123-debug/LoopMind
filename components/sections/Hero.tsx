'use client'

import React from 'react'
import Gradient from '@/components/ui/Gradient'
import ContinuousMemoryLoop from '@/components/visualizations/ContinuousMemoryLoop'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Gradient className="absolute inset-0 opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-light-50 via-light-100 to-light-50" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-full max-w-2xl opacity-20">
          <ContinuousMemoryLoop width="100%" height="100%" showCaption={false} />
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
          The Memory OS for
          <br />
          AI Agents
        </h1>

        <p className="text-xl md:text-2xl text-foreground/70 mb-8 max-w-3xl mx-auto">
          LoopMind brings together continuous learning memory and an enterprise-grade framework for building, serving, and deploying agents that remember, learn, and improve.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-foreground text-background hover:bg-light-700 rounded-lg font-semibold transition-all duration-75">
            Try SDK
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-light-200 hover:border-foreground rounded-lg font-semibold transition-all duration-75">
            See Live Demo
          </button>
        </div>
      </div>
    </section>
  )
}
