"use client"

import { motion } from "framer-motion"
import { Target, Zap } from "lucide-react"

interface DailyGoalProps {
  current: number
  target: number
  xpEarned: number
}

export function DailyGoal({ current, target, xpEarned }: DailyGoalProps) {
  const progress = Math.min((current / target) * 100, 100)
  const isComplete = current >= target
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-primary via-primary to-primary/80 rounded-3xl p-4 text-primary-foreground shadow-xl shadow-primary/30 relative overflow-hidden"
    >
      {/* Background decoration */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute -left-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full"
      />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <motion.div
              animate={isComplete ? { rotate: [0, 360] } : { scale: [1, 1.1, 1] }}
              transition={{ duration: isComplete ? 1 : 2, repeat: Infinity }}
            >
              <Target className="w-5 h-5" />
            </motion.div>
            <span className="font-bold">Target Harian</span>
          </div>
          
          <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
            <Zap className="w-4 h-4 text-accent" />
            <span className="font-bold text-sm">{xpEarned} XP</span>
          </div>
        </div>
        
        <div className="flex items-end gap-2 mb-2">
          <motion.span
            key={current}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl font-black"
          >
            {current}
          </motion.span>
          <span className="text-lg font-medium opacity-80 mb-1">/ {target} menit</span>
        </div>
        
        {/* Progress Bar */}
        <div className="h-4 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full rounded-full ${isComplete ? "bg-success" : "bg-white"} relative`}
          >
            {!isComplete && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              />
            )}
          </motion.div>
        </div>
        
        <p className="text-xs mt-2 opacity-80">
          {isComplete 
            ? "🎉 Target harian tercapai! Lanjutkan untuk bonus XP!" 
            : `Tinggal ${target - current} menit lagi untuk mencapai target!`
          }
        </p>
      </div>
    </motion.div>
  )
}
