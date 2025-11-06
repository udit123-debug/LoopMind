'use client'

import React from 'react'
import MemoryFlow from '@/components/visualizations/MemoryFlow'
import WorkflowOrchestration from '@/components/visualizations/WorkflowOrchestration'
import CoreArchitecture from '@/components/visualizations/CoreArchitecture'
import LearningCycle from '@/components/visualizations/LearningCycle'
import DataIntegrationHub from '@/components/visualizations/DataIntegrationHub'

export default function Features() {
  const features = [
    {
      number: '01',
      title: 'LoopMind Cloud',
      description: 'Persistent, context-aware memory fabric with self-learning engine. Enterprise-grade governance with secure, versioned, auditable memory.',
      items: ['Memory Fabric', 'Self-Learning', 'Enterprise Governance'],
    },
    {
      number: '02',
      title: 'Workflows',
      description: 'Event-driven, async-first workflow engine that orchestrates multi-step AI processes. Built for speed with seamless integration.',
      items: ['Orchestrate', 'Built for Speed', 'Event-Driven'],
    },
    {
      number: '03',
      title: 'LoopMind Core',
      description: 'Developer-first agent framework with modular building blocks. Rapidly accelerates time-to-production with unified SDKs.',
      items: ['Modular building blocks', 'Developer-First', 'Unified SDKs'],
    },
  ]

  return (
    <section className="relative py-32 bg-light-50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-light-50 via-light-100 to-light-50 opacity-40" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The Memory OS for AI Agents
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Enable AI agents to continuously learn from every interaction, workflow, and correction — just like a human team that gets smarter every day.
          </p>
        </div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center gap-12"
            >
              <div className={`flex-1 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="text-foreground/60 text-sm font-mono mb-4">
                  {feature.number}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  {feature.title}
                </h3>
                <p className="text-foreground/70 text-lg mb-6">
                  {feature.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {feature.items.map((item: string, i: number) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-light-100 border border-light-200 rounded-lg text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <button className="mt-6 px-6 py-3 bg-foreground text-background hover:bg-light-700 rounded-lg font-semibold transition-all duration-75">
                  Learn more
                </button>
              </div>
              <div className={`flex-1 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="h-64 bg-light-100 rounded-2xl border border-light-200 overflow-hidden relative shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-br from-light-100 via-light-200 to-light-100 opacity-30" />
                  <FeatureVisual index={index} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureVisual({ index }: { index: number }) {
  const visualizations = [
    <MemoryFlow key="memory" width="100%" height="100%" />,
    <WorkflowOrchestration key="workflow" width="100%" height="100%" />,
    <CoreArchitecture key="core" width="100%" height="100%" />,
    <LearningCycle key="cycle" width="100%" height="100%" />,
    <DataIntegrationHub key="hub" width="100%" height="100%" />,
  ]

  return (
    <div className="relative w-full h-full p-4 flex items-center justify-center">
      {visualizations[index] || <span className="text-foreground/40">Feature Visual {index + 1}</span>}
    </div>
  )
}
