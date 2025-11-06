'use client'

import React from 'react'

export default function WorkflowOrchestration() {
  const nodes = [
    { label: 'EVENT', color: '#37D7FA' },
    { label: 'ORCHESTRATE', color: '#4B72FE' },
    { label: 'PROCESS', color: '#FF8DF2' },
    { label: 'PROCESS', color: '#FF8DF2' },
    { label: 'OUTPUT', color: '#FF8705' },
  ]

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      <div className="grid grid-cols-3 gap-4 w-full">
        <div className="text-center">
          <div className="text-xs font-bold" style={{ color: nodes[0].color }}>
            {nodes[0].label}
          </div>
        </div>
        <div className="col-span-2 grid grid-rows-3 gap-2">
          <div className="text-center">
            <div className="text-xs font-bold" style={{ color: nodes[1].color }}>
              {nodes[1].label}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs font-bold" style={{ color: nodes[2].color }}>
              {nodes[2].label}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs font-bold" style={{ color: nodes[3].color }}>
              {nodes[3].label}
            </div>
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs font-bold" style={{ color: nodes[4].color }}>
            {nodes[4].label}
          </div>
        </div>
      </div>
    </div>
  )
}
