"use client"

import { motion } from "framer-motion"
import { Mascot } from "./mascot"

interface SplashScreenProps {
  onComplete?: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 bg-gradient-to-b from-primary via-primary to-primary/90 flex flex-col items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", bounce: 0.5, duration: 1 }}
      >
        <Mascot mood="excited" size="lg" />
      </motion.div>
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-4xl font-black text-primary-foreground mt-6"
      >
        PlayTest ID
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-primary-foreground/80 mt-2 text-sm"
      >
        Test Apps, Earn Rewards
      </motion.p>
      
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 150 }}
        transition={{ delay: 1, duration: 1.5 }}
        className="h-1.5 bg-primary-foreground/30 rounded-full mt-8 overflow-hidden"
      >
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="h-full w-1/3 bg-primary-foreground rounded-full"
        />
      </motion.div>
    </motion.div>
  )
}
