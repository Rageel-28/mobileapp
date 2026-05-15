"use client"

import { motion } from "framer-motion"

interface MascotProps {
  mood?: "happy" | "excited" | "thinking" | "celebrating"
  size?: "sm" | "md" | "lg"
  message?: string
}

export function Mascot({ mood = "happy", size = "md", message }: MascotProps) {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24",
    lg: "w-32 h-32"
  }

  const getMoodAnimation = () => {
    switch (mood) {
      case "excited":
        return {
          y: [0, -8, 0],
          transition: { repeat: Infinity, duration: 0.5 }
        }
      case "celebrating":
        return {
          rotate: [-5, 5, -5],
          y: [0, -10, 0],
          transition: { repeat: Infinity, duration: 0.6 }
        }
      case "thinking":
        return {
          rotate: [0, 5, 0],
          transition: { repeat: Infinity, duration: 2 }
        }
      default:
        return {
          y: [0, -4, 0],
          transition: { repeat: Infinity, duration: 2, ease: "easeInOut" }
        }
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        className={`${sizeClasses[size]} relative`}
        animate={getMoodAnimation()}
      >
        {/* Robot Body */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
          {/* Body */}
          <motion.rect
            x="25"
            y="35"
            width="50"
            height="45"
            rx="10"
            className="fill-primary"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
          />
          
          {/* Head */}
          <motion.rect
            x="20"
            y="10"
            width="60"
            height="30"
            rx="8"
            className="fill-primary"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          />
          
          {/* Antenna */}
          <motion.circle
            cx="50"
            cy="5"
            r="5"
            className="fill-accent"
            animate={{ 
              scale: mood === "celebrating" ? [1, 1.3, 1] : 1,
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ repeat: Infinity, duration: 1 }}
          />
          <line x1="50" y1="10" x2="50" y2="5" className="stroke-primary stroke-2" />
          
          {/* Eyes */}
          <motion.circle
            cx="35"
            cy="22"
            r="6"
            className="fill-white"
          />
          <motion.circle
            cx="65"
            cy="22"
            r="6"
            className="fill-white"
          />
          
          {/* Pupils */}
          <motion.circle
            cx="36"
            cy="23"
            r="3"
            className="fill-foreground"
            animate={mood === "excited" ? { scale: [1, 1.2, 1] } : {}}
            transition={{ repeat: Infinity, duration: 0.5 }}
          />
          <motion.circle
            cx="66"
            cy="23"
            r="3"
            className="fill-foreground"
            animate={mood === "excited" ? { scale: [1, 1.2, 1] } : {}}
            transition={{ repeat: Infinity, duration: 0.5 }}
          />
          
          {/* Mouth */}
          {mood === "happy" || mood === "excited" || mood === "celebrating" ? (
            <motion.path
              d="M 40 30 Q 50 38 60 30"
              className="stroke-white stroke-2 fill-none"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.4 }}
            />
          ) : (
            <line x1="40" y1="32" x2="60" y2="32" className="stroke-white stroke-2" strokeLinecap="round" />
          )}
          
          {/* Arms */}
          <motion.rect
            x="10"
            y="45"
            width="15"
            height="8"
            rx="4"
            className="fill-primary/80"
            animate={mood === "celebrating" ? { rotate: [-20, 20, -20] } : {}}
            transition={{ repeat: Infinity, duration: 0.5 }}
            style={{ originX: 1, originY: 0.5 }}
          />
          <motion.rect
            x="75"
            y="45"
            width="15"
            height="8"
            rx="4"
            className="fill-primary/80"
            animate={mood === "celebrating" ? { rotate: [20, -20, 20] } : {}}
            transition={{ repeat: Infinity, duration: 0.5 }}
            style={{ originX: 0, originY: 0.5 }}
          />
          
          {/* Screen/Chest */}
          <rect x="35" y="45" width="30" height="20" rx="4" className="fill-secondary" />
          <motion.rect
            x="38"
            y="48"
            width="24"
            height="4"
            rx="2"
            className="fill-success"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          />
          <motion.rect
            x="38"
            y="55"
            width="18"
            height="4"
            rx="2"
            className="fill-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          />
          
          {/* Legs */}
          <rect x="32" y="80" width="12" height="15" rx="6" className="fill-primary/80" />
          <rect x="56" y="80" width="12" height="15" rx="6" className="fill-primary/80" />
        </svg>
      </motion.div>
      
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="bg-card px-4 py-2 rounded-2xl shadow-md border border-border max-w-[200px]"
        >
          <p className="text-sm font-medium text-center text-foreground">{message}</p>
          {/* Speech bubble tail */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-card" />
        </motion.div>
      )}
    </div>
  )
}
