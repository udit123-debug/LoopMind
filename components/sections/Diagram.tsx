'use client'

import React from 'react'
import ContinuousLearningFlowText from '@/components/visualizations/ContinuousLearningFlowText'

export default function Diagram() {
  return (
    <section className="relative py-32 bg-light-100 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-light-200 via-light-300 to-light-200 opacity-30" />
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
                <ContinuousLearningFlowText width="100%" height="100%" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
