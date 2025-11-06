'use client'

import React from 'react'

interface ContinuousMemoryLoopProps {
  className?: string
  width?: number | string
  height?: number | string
  showCaption?: boolean
}

export default function ContinuousMemoryLoop({
  className = '',
  width = 400,
  height = 400,
  showCaption = true,
}: ContinuousMemoryLoopProps) {
  return (
    <div
      className={`relative w-full h-full flex items-center justify-center ${className}`}
      style={{ width, height }}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Circular path using CSS */}
        <div className="absolute w-60 h-60 border-2 border-transparent border-t-[#37D7FA] border-r-[#4B72FE] border-b-[#FF8DF2] border-l-[#FF8705] rounded-full opacity-30" />

        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="text-xl font-bold bg-gradient-to-r from-[#37D7FA] via-[#4B72FE] to-[#FF8DF2] bg-clip-text text-transparent">
            MEMORY
          </div>
        </div>

        <div className="absolute bottom-0 left-0 transform translate-x-1/2 translate-y-1/2">
          <div className="text-xl font-bold bg-gradient-to-r from-[#4B72FE] via-[#FF8DF2] to-[#FF8705] bg-clip-text text-transparent">
            LEARN
          </div>
        </div>

        <div className="absolute bottom-0 right-0 transform -translate-x-1/2 translate-y-1/2">
          <div className="text-xl font-bold bg-gradient-to-r from-[#FF8DF2] via-[#FF8705] to-[#37D7FA] bg-clip-text text-transparent">
            IMPROVE
          </div>
        </div>
      </div>

      {showCaption && (
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 opacity-70">
          Continuous learning memory fabric
        </div>
      )}
    </div>
  )
}
