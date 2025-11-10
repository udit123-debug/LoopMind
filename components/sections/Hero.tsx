'use client'

import React, { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useParallax } from '@/hooks/useParallax'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const backgroundRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useParallax(backgroundRef, { speed: 0.4, direction: 'down' })

  useEffect(() => {
    const content = contentRef.current
    if (!content) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, content)

    return () => ctx.revert()
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div ref={backgroundRef} className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-light-50/90 via-light-100/80 to-light-50/90 z-10" />
        <Image
          src="/images/hero/hero-background.png"
          alt="Hero background"
          fill
          className="object-cover"
          priority
          quality={90}
        />
      </div>
      
      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
          The Memory OS for
          <br />
          AI Agents
        </h1>

        <p className="text-xl md:text-2xl text-foreground/70 mb-8 max-w-3xl mx-auto">
          LoopMind brings together continuous learning memory and an enterprise-grade framework for building, serving, and deploying agents that remember, learn, and improve.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-foreground text-background hover:bg-light-700 rounded-lg font-semibold transition-all duration-75">
            Try SDK
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-light-200 hover:border-foreground rounded-lg font-semibold transition-all duration-75">
            See Live Demo
          </button>
        </div>
      </div>
    </section>
  )
}
