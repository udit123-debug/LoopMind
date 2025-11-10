'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface UseParallaxOptions {
  speed?: number
  direction?: 'up' | 'down'
  start?: string
  end?: string
}

export function useParallax(
  elementRef: React.RefObject<HTMLElement>,
  options: UseParallaxOptions = {}
) {
  const { speed = 0.3, direction = 'down', start = 'top bottom', end = 'bottom top' } = options

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const ctx = gsap.context(() => {
      const yValue = direction === 'down' ? speed * 100 : -speed * 100

      gsap.to(element, {
        y: yValue,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start,
          end,
          scrub: true,
        },
      })
    }, element)

    return () => ctx.revert()
  }, [elementRef, speed, direction, start, end])
}

