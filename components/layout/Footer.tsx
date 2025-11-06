'use client'

import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-light-100 border-t border-light-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">LoopMind</h3>
            <p className="text-foreground/60 text-sm">
              The Memory OS for AI Agents. Continuous learning memory fabric that enables AI agents to remember, learn, and improve.
            </p>
          </div>

          {['Solutions', 'Products', 'Resources', 'Company'].map((title) => (
            <div key={title}>
              <h4 className="font-semibold mb-4">{title}</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                {Array.from({ length: 4 }).map((_, i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-foreground transition-colors duration-75">
                      Link {i + 1}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-light-200 text-center text-sm text-foreground/60">
          © 2025 LoopMind. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
