"use client"

import { motion } from "framer-motion"

interface BackgroundDecorProps {
  variant?: "home" | "explore" | "wallet" | "profile"
}

export function BackgroundDecor({ variant = "home" }: BackgroundDecorProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-playtest" />
      
      {/* Pattern overlay */}
      <div className="absolute inset-0 bg-pattern-circles opacity-50" />
      
      {/* Floating decorative shapes */}
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br from-primary/10 to-primary/5 blur-xl"
      />
      
      <motion.div
        animate={{ 
          y: [0, 10, 0],
          x: [0, -5, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute top-1/4 -left-16 w-32 h-32 rounded-full bg-gradient-to-tr from-accent/10 to-accent/5 blur-xl"
      />
      
      <motion.div
        animate={{ 
          y: [0, -10, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ 
          duration: 7, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-1/3 -right-12 w-28 h-28 rounded-full bg-gradient-to-bl from-success/10 to-success/5 blur-xl"
      />
      
      {/* Small decorative dots */}
      {variant === "home" && (
        <>
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-20 right-16 w-2 h-2 rounded-full bg-primary/40"
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
            className="absolute top-40 left-8 w-3 h-3 rounded-full bg-accent/40"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
            className="absolute top-60 right-8 w-2 h-2 rounded-full bg-success/40"
          />
        </>
      )}
      
      {variant === "wallet" && (
        <>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-32 right-4 w-16 h-16 border-2 border-dashed border-accent/20 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-40 left-4 w-20 h-20 border-2 border-dashed border-primary/20 rounded-full"
          />
        </>
      )}
      
      {variant === "explore" && (
        <>
          <motion.div
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-24 left-6 text-2xl opacity-20"
          >
            ★
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-48 right-4 text-xl opacity-20"
          >
            ◆
          </motion.div>
        </>
      )}
    </div>
  )
}
