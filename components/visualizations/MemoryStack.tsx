'use client'

import React from 'react'

interface MemoryStackProps {
  className?: string
  width?: number | string
  height?: number | string
}

export default function MemoryStack({
  className = '',
  width = 300,
  height = 500,
}: MemoryStackProps) {
  const blocks = [
    { label: 'MEMORY', color: '#37D7FA' },
    { label: 'MEMORY', color: '#4B72FE' },
    { label: 'MEMORY', color: '#FF8DF2' },
    { label: 'MEMORY', color: '#FF8705' },
    { label: 'MEMORY', color: '#37D7FA' },
    { label: 'MEMORY', color: '#4B72FE' },
  ]

  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-end ${className}`} style={{ width, height }}>
      {blocks.map((block, index) => (
        <div
          key={index}
          className="text-2xl font-bold mb-2"
          style={{ color: block.color }}
        >
          {block.label}
        </div>
      ))}
    </div>
  )
}
