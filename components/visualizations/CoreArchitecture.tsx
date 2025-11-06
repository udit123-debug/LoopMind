'use client'

import React from 'react'

export default function CoreArchitecture() {
  const modules = [
    { label: 'SDK', color: '#37D7FA' },
    { label: 'API', color: '#4B72FE' },
    { label: 'CORE', color: '#FF8DF2' },
    { label: 'MEMORY', color: '#FF8705' },
    { label: 'LEARNING', color: '#37D7FA' },
  ]

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      <div className="grid grid-cols-3 gap-4 w-full">
        <div className="text-center col-start-2">
          <div className="text-xs font-bold" style={{ color: modules[0].color }}>
            {modules[0].label}
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs font-bold" style={{ color: modules[1].color }}>
            {modules[1].label}
          </div>
        </div>
        <div className="text-center col-start-2">
          <div className="text-lg font-bold" style={{ color: modules[2].color }}>
            {modules[2].label}
          </div>
        </div>
        <div className="text-center col-start-3">
          <div className="text-xs font-bold" style={{ color: modules[3].color }}>
            {modules[3].label}
          </div>
        </div>
        <div className="text-center col-start-2">
          <div className="text-xs font-bold" style={{ color: modules[4].color }}>
            {modules[4].label}
          </div>
        </div>
      </div>
    </div>
  )
}
