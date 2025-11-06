'use client'

import React from 'react'

export default function MemoryFlow() {
  const steps = [
    { label: 'PARSE', color: '#37D7FA' },
    { label: 'EXTRACT', color: '#4B72FE' },
    { label: 'INDEX', color: '#FF8DF2' },
    { label: 'STORE', color: '#FF8705' },
  ]

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      <div className="flex items-center justify-between w-full px-4">
        {steps.map((step, index) => (
          <div key={step.label} className="flex items-center">
            <div className="text-center">
              <div
                className="text-xs font-bold"
                style={{ color: step.color }}
              >
                {step.label}
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="w-8 h-0.5 bg-gradient-to-r mx-2 opacity-40" style={{ background: `linear-gradient(to right, ${step.color}, ${steps[index + 1].color})` }} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
