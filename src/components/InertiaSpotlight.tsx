'use client'

import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function InertiaSpotlight() {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 150, damping: 20 })
  const y = useSpring(rawY, { stiffness: 150, damping: 20 })

  const background = useTransform([x, y], ([latestX, latestY]) => {
    return `radial-gradient(600px circle at ${latestX}px ${latestY}px, rgba(94, 106, 210, 0.12), transparent 70%)`
  })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [rawX, rawY])

  return (
    <motion.div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        background,
      }}
      aria-hidden="true"
    />
  )
}
