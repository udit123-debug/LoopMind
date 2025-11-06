'use client'

import React from 'react'
import ArtistNetwork from '@/components/visualizations/ArtistNetwork'
import Gradient from '@/components/ui/Gradient'

export default function TopArtists() {
  const artists = [
    { id: 1, name: 'Artist One', color: '#37D7FA' },
    { id: 2, name: 'Artist Two', color: '#4B72FE' },
    { id: 3, name: 'Artist Three', color: '#FF8DF2' },
    { id: 4, name: 'Artist Four', color: '#FF8705' },
    { id: 5, name: 'Artist Five', color: '#37D7FA' },
    { id: 6, name: 'Artist Six', color: '#4B72FE' },
  ]

  return (
    <section className="relative py-32 bg-light-100 overflow-hidden">
      <div className="absolute inset-0">
        <Gradient className="absolute inset-0 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-light-50 via-light-100 to-light-200 opacity-60" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <div className="w-full max-w-4xl opacity-10">
          <ArtistNetwork width="100%" height="100%" />
        </div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">
              Top Artists
            </h2>
            <p className="text-foreground/70 text-lg">
              Discover the most popular artists in our network
            </p>
          </div>
          <button className="px-6 py-3 text-foreground/80 hover:text-foreground border-2 border-light-200 hover:border-foreground rounded-lg font-semibold transition-all duration-75 bg-light-50/50 backdrop-blur-sm">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {artists.map((artist) => (
            <div
              key={artist.id}
              className="bg-light-50 rounded-2xl p-4 border border-light-200 text-center cursor-pointer group relative overflow-hidden backdrop-blur-sm"
            >
              <div className="w-full aspect-square rounded-full mb-4 mx-auto flex items-center justify-center overflow-hidden relative"
                style={{
                  background: `linear-gradient(135deg, ${artist.color}20, ${artist.color}40)`,
                  border: `2px solid ${artist.color}30`,
                }}
              >
                <span
                  className="text-2xl font-bold relative z-10"
                  style={{ color: artist.color }}
                >
                  {artist.name.charAt(0)}
                </span>
              </div>

              <div className="text-foreground/70 font-medium text-sm truncate relative z-10">
                {artist.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
