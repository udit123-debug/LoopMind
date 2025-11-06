'use client'

import React from 'react'

interface DataIntegrationHubProps {
  className?: string
  width?: number | string
  height?: number | string
}

export default function DataIntegrationHub({
  className = '',
  width = 500,
  height = 500,
}: DataIntegrationHubProps) {
  const dataSources = [
    { label: 'API', position: 'top' },
    { label: 'DB', position: 'right-top' },
    { label: 'FILE', position: 'right-bottom' },
    { label: 'API', position: 'bottom' },
    { label: 'DB', position: 'left-bottom' },
    { label: 'FILE', position: 'left-top' },
  ]

  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`} style={{ width, height }}>
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="text-4xl font-bold bg-gradient-to-r from-[#37D7FA] via-[#4B72FE] via-[#FF8DF2] to-[#FF8705] bg-clip-text text-transparent">
          HUB
        </div>
        {dataSources.map((source, index) => (
          <div
            key={index}
            className={`absolute text-sm font-bold bg-gradient-to-r from-[#37D7FA] to-[#FF8705] bg-clip-text text-transparent`}
            style={{
              [source.position.includes('top') ? 'top' : source.position.includes('bottom') ? 'bottom' : 'top']: source.position.includes('top') ? '10%' : source.position.includes('bottom') ? '10%' : '50%',
              [source.position.includes('left') ? 'left' : source.position.includes('right') ? 'right' : 'left']: source.position.includes('left') ? '10%' : source.position.includes('right') ? '10%' : '50%',
              transform: 'translate(-50%, -50%)',
            }}
          >
            {source.label}
          </div>
        ))}
      </div>
    </div>
  )
}
