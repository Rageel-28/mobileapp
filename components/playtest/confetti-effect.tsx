"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

interface ConfettiEffectProps {
  trigger: boolean
  duration?: number
}

const confettiColors = [
  "#8B5CF6", // Purple
  "#22C55E", // Green  
  "#F59E0B", // Gold
  "#EF4444", // Red
  "#3B82F6", // Blue
  "#EC4899", // Pink
]

export function ConfettiEffect({ trigger, duration = 3000 }: ConfettiEffectProps) {
  const [particles, setParticles] = useState<Array<{
    id: number
    x: number
    color: string
    delay: number
    rotation: number
    size: number
  }>>([])

  useEffect(() => {
    if (trigger) {
      const newParticles = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        delay: Math.random() * 0.5,
        rotation: Math.random() * 360,
        size: Math.random() * 8 + 4
      }))
      setParticles(newParticles)
      
      const timer = setTimeout(() => setParticles([]), duration)
      return () => clearTimeout(timer)
    }
  }, [trigger, duration])

  return (
    <AnimatePresence>
      {particles.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              initial={{ 
                x: `${particle.x}vw`,
                y: -20,
                rotate: 0,
                opacity: 1
              }}
              animate={{ 
                y: "110vh",
                rotate: particle.rotation + 720,
                opacity: [1, 1, 0]
              }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 3,
                delay: particle.delay,
                ease: "linear"
              }}
              style={{
                position: "absolute",
                width: particle.size,
                height: particle.size,
                backgroundColor: particle.color,
                borderRadius: Math.random() > 0.5 ? "50%" : "2px"
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  )
}
