"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

interface StatsCardProps {
  icon: ReactNode
  label: string
  value: string | number
  subtext?: string
  color?: "primary" | "success" | "accent" | "warning"
  delay?: number
}

export function StatsCard({ 
  icon, 
  label, 
  value, 
  subtext, 
  color = "primary",
  delay = 0 
}: StatsCardProps) {
  const colorClasses = {
    primary: "from-primary/20 to-primary/5 border-primary/30",
    success: "from-success/20 to-success/5 border-success/30",
    accent: "from-accent/20 to-accent/5 border-accent/30",
    warning: "from-warning/20 to-warning/5 border-warning/30"
  }
  
  const iconColorClasses = {
    primary: "text-primary bg-primary/20",
    success: "text-success bg-success/20",
    accent: "text-accent bg-accent/20",
    warning: "text-warning bg-warning/20"
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", bounce: 0.4 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className={`bg-gradient-to-br ${colorClasses[color]} rounded-2xl p-4 border-2 cursor-pointer`}
    >
      <div className="flex items-start justify-between">
        <motion.div
          initial={{ rotate: -20 }}
          animate={{ rotate: 0 }}
          transition={{ delay: delay + 0.2, type: "spring" }}
          className={`w-10 h-10 rounded-xl ${iconColorClasses[color]} flex items-center justify-center`}
        >
          {icon}
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay + 0.1 }}
        className="mt-3"
      >
        <p className="text-muted-foreground text-xs font-medium">{label}</p>
        <motion.p
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.2, type: "spring", bounce: 0.5 }}
          className="text-foreground text-xl font-black"
        >
          {value}
        </motion.p>
        {subtext && (
          <p className="text-muted-foreground text-xs mt-0.5">{subtext}</p>
        )}
      </motion.div>
    </motion.div>
  )
}
