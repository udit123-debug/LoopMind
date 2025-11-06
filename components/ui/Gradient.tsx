'use client'

import React from 'react'

interface GradientProps {
  className?: string
}

export default function Gradient({ className = '' }: GradientProps) {
  return (
    <div
      className={`absolute inset-0 ${className}`}
      style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(55, 215, 250, 0.1) 0%, transparent 50%)',
      }}
    />
  )
}
