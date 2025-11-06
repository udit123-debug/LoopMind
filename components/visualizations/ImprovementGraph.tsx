'use client'

import React from 'react'

interface ImprovementGraphProps {
  className?: string
  width?: number | string
  height?: number | string
}

export default function ImprovementGraph({
  className = '',
  width = 600,
  height = 400,
}: ImprovementGraphProps) {
  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`} style={{ width, height }}>
      <div className="relative w-full h-full flex items-center justify-between px-8">
        <div className="text-base font-bold bg-gradient-to-r from-[#37D7FA] to-[#4B72FE] bg-clip-text text-transparent">
          START
        </div>
        <div className="flex-1 h-1 bg-gradient-to-r from-[#37D7FA] via-[#4B72FE] via-[#FF8DF2] to-[#FF8705] mx-4 rounded-full" />
        <div className="text-base font-bold bg-gradient-to-r from-[#FF8DF2] to-[#FF8705] bg-clip-text text-transparent">
          IMPROVE
        </div>
      </div>
    </div>
  )
}
