'use client'

import React from 'react'

interface ArtistNetworkProps {
  className?: string
  width?: number | string
  height?: number | string
}

export default function ArtistNetwork({
  className = '',
  width = 400,
  height = 400,
}: ArtistNetworkProps) {
  const nodes = [
    { label: 'ARTIST', x: '50%', y: '20%', color: '#37D7FA' },
    { label: 'ARTIST', x: '20%', y: '50%', color: '#4B72FE' },
    { label: 'ARTIST', x: '80%', y: '50%', color: '#FF8DF2' },
    { label: 'ARTIST', x: '30%', y: '80%', color: '#FF8705' },
    { label: 'ARTIST', x: '70%', y: '80%', color: '#37D7FA' },
  ]

  return (
    <div className={`relative w-full h-full ${className}`} style={{ width, height }}>
      {nodes.map((node, index) => (
        <div
          key={index}
          className="absolute text-lg font-bold transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: node.x,
            top: node.y,
            color: node.color,
          }}
        >
          {node.label}
        </div>
      ))}
    </div>
  )
}
