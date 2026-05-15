"use client"

import { motion } from "framer-motion"

interface AchievementBadgeProps {
  icon: string
  name: string
  description: string
  unlocked: boolean
  progress?: number
  maxProgress?: number
}

export function AchievementBadge({ 
  icon, 
  name, 
  description, 
  unlocked, 
  progress,
  maxProgress 
}: AchievementBadgeProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`flex flex-col items-center p-3 rounded-2xl cursor-pointer transition-all ${
        unlocked 
          ? "bg-gradient-to-b from-accent/20 to-accent/5 border-2 border-accent/30" 
          : "bg-muted/50 border-2 border-transparent opacity-60"
      }`}
    >
      <motion.div
        animate={unlocked ? { 
          rotate: [0, -10, 10, 0],
          scale: [1, 1.1, 1]
        } : {}}
        transition={{ repeat: unlocked ? Infinity : 0, duration: 3, repeatDelay: 2 }}
        className={`text-4xl mb-2 ${unlocked ? "" : "grayscale"}`}
      >
        {icon}
      </motion.div>
      
      <span className={`text-xs font-bold text-center ${unlocked ? "text-foreground" : "text-muted-foreground"}`}>
        {name}
      </span>
      
      {!unlocked && progress !== undefined && maxProgress !== undefined && (
        <div className="w-full mt-2">
          <div className="h-1.5 bg-border rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(progress / maxProgress) * 100}%` }}
              className="h-full bg-muted-foreground rounded-full"
            />
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-1">
            {progress}/{maxProgress}
          </p>
        </div>
      )}
      
      {unlocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="mt-1"
        >
          <span className="text-[10px] text-accent font-medium">Unlocked!</span>
        </motion.div>
      )}
    </motion.div>
  )
}
