'use client'

import React from 'react'

interface LearningCycleProps {
  className?: string
  width?: number | string
  height?: number | string
}

export default function LearningCycle({
  className = '',
  width = 200,
  height = 200,
}: LearningCycleProps) {
  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`} style={{ width, height }}>
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Circular path */}
        <div className="absolute w-40 h-40 border-2 border-transparent border-t-[#37D7FA] border-r-[#4B72FE] border-b-[#FF8DF2] border-l-[#FF8705] rounded-full opacity-40" />

        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-sm font-bold bg-gradient-to-r from-[#37D7FA] to-[#4B72FE] bg-clip-text text-transparent">
            INPUT
          </div>
        </div>

        <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
          <div className="text-sm font-bold bg-gradient-to-r from-[#4B72FE] to-[#FF8DF2] bg-clip-text text-transparent">
            PROCESS
          </div>
        </div>

        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
          <div className="text-sm font-bold bg-gradient-to-r from-[#FF8DF2] to-[#FF8705] bg-clip-text text-transparent">
            OUTPUT
          </div>
        </div>
      </div>
    </div>
  )
}
