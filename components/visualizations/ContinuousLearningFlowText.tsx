'use client'

import React from 'react'

interface ContinuousLearningFlowTextProps {
  className?: string
  width?: number | string
  height?: number | string
}

export default function ContinuousLearningFlowText({
  className = '',
  width = 800,
  height = 500,
}: ContinuousLearningFlowTextProps) {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center ${className}`}
      style={{ width, height }}
    >
      <div className="relative w-full h-full">
        {/* Flow paths using CSS */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute w-full h-full">
            <div className="absolute top-1/2 left-[12.5%] w-[25%] h-0.5 bg-gradient-to-r from-[#37D7FA] via-[#4B72FE] to-[#FF8DF2] opacity-60 transform rotate-[-20deg] origin-left" />
            <div className="absolute top-[30%] left-[37.5%] w-[25%] h-0.5 bg-gradient-to-r from-[#4B72FE] via-[#FF8DF2] to-[#FF8705] opacity-60 transform rotate-[20deg] origin-left" />
            <div className="absolute top-1/2 left-[62.5%] w-[25%] h-0.5 bg-gradient-to-r from-[#FF8DF2] via-[#FF8705] to-[#37D7FA] opacity-60 transform rotate-[-20deg] origin-left" />
            <div className="absolute top-[30%] left-[12.5%] w-[75%] h-0.5 bg-gradient-to-r from-[#FF8705] via-[#37D7FA] to-[#4B72FE] opacity-50 transform rotate-[10deg] origin-left border-dashed border-t-2" />
          </div>
        </div>

        {/* Text nodes */}
        <div className="absolute left-[12.5%] top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#37D7FA] via-[#4B72FE] to-[#FF8DF2] bg-clip-text text-transparent">
            INTERACTION
          </div>
          <div className="text-sm text-gray-600 text-center mt-1">Input</div>
        </div>

        <div className="absolute left-[37.5%] top-[30%] transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#4B72FE] via-[#FF8DF2] to-[#FF8705] bg-clip-text text-transparent">
            LEARNING
          </div>
          <div className="text-sm text-gray-600 text-center mt-1">Process</div>
        </div>

        <div className="absolute left-[62.5%] top-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FF8DF2] via-[#FF8705] to-[#37D7FA] bg-clip-text text-transparent">
            MEMORY
          </div>
          <div className="text-sm text-gray-600 text-center mt-1">Store</div>
        </div>

        <div className="absolute left-[87.5%] top-[30%] transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#FF8705] via-[#37D7FA] to-[#4B72FE] bg-clip-text text-transparent">
            IMPROVE
          </div>
          <div className="text-sm text-gray-600 text-center mt-1">Output</div>
        </div>
      </div>
    </div>
  )
}
