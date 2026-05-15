"use client"

import { motion } from "framer-motion"
import { Flame } from "lucide-react"

interface StreakBadgeProps {
  streak: number
  isActive?: boolean
}

export function StreakBadge({ streak, isActive = true }: StreakBadgeProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-bold text-sm cursor-pointer ${
        isActive 
          ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30" 
          : "bg-muted text-muted-foreground"
      }`}
    >
      <motion.div
        animate={isActive ? { 
          scale: [1, 1.2, 1],
          rotate: [0, -10, 10, 0]
        } : {}}
        transition={{ repeat: Infinity, duration: 1 }}
      >
        <Flame className="w-4 h-4" />
      </motion.div>
      <span>{streak}</span>
    </motion.div>
  )
}
