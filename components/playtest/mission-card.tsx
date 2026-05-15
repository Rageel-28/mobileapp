"use client"

import { motion } from "framer-motion"
import { Clock, Coins, ChevronRight, CheckCircle2, Play, Star, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface MissionCardProps {
  id: number
  appName: string
  appIcon: string
  developer: string
  progress: number
  maxProgress: number
  dayProgress: number
  maxDays: number
  reward: number
  status: "active" | "completed" | "pending"
  previewImage?: string
  rating?: number
  downloads?: string
  onTap?: () => void
}

export function MissionCard({
  appName,
  appIcon,
  developer,
  progress,
  maxProgress,
  dayProgress,
  maxDays,
  reward,
  status,
  previewImage,
  rating = 4.5,
  downloads = "10K+",
  onTap
}: MissionCardProps) {
  const progressPercent = (progress / maxProgress) * 100
  
  const statusColors = {
    active: "bg-primary text-primary-foreground",
    completed: "bg-emerald-500 text-white",
    pending: "bg-amber-500 text-white"
  }
  
  const statusText = {
    active: "Aktif",
    completed: "Selesai",
    pending: "Pending"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onTap}
      className="bg-card rounded-3xl shadow-xl border border-border/50 cursor-pointer overflow-hidden"
    >
      {/* Preview Image Banner */}
      {previewImage && (
        <div className="relative h-40 w-full overflow-hidden">
          <Image
            src={previewImage}
            alt={`${appName} preview`}
            fill
            className="object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Status Badge on Image */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={`absolute top-3 right-3 px-3 py-1 rounded-full ${statusColors[status]} text-xs font-bold shadow-lg`}
          >
            {statusText[status]}
          </motion.div>
          
          {/* Reward Badge on Image */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-amber-500 text-white text-sm font-bold shadow-lg flex items-center gap-1"
          >
            <Coins className="w-4 h-4" />
            Rp {reward.toLocaleString('id-ID')}
          </motion.div>
        </div>
      )}
      
      <div className="p-4">
        <div className="flex gap-3">
          {/* App Icon */}
          <motion.div
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.5 }}
            className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center overflow-hidden shrink-0 border-2 border-primary/20 shadow-md"
          >
            <span className="text-2xl">{appIcon}</span>
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-foreground text-base truncate">{appName}</h3>
            <p className="text-muted-foreground text-xs">{developer}</p>
            
            {/* Rating & Downloads Row */}
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="text-xs font-medium text-foreground">{rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Download className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{downloads}</span>
              </div>
            </div>
          </div>
          
          {/* No preview image - show status badge here */}
          {!previewImage && (
            <div className={`self-start px-2 py-1 rounded-full ${statusColors[status]} text-xs font-bold`}>
              {statusText[status]}
            </div>
          )}
        </div>
        
        {/* Progress Section */}
        <div className="mt-4 space-y-2">
          {/* Time Progress */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" /> Waktu Testing Hari Ini
              </span>
              <span className="text-xs font-bold text-foreground">
                {Math.floor(progress / 60)}m / {Math.floor(maxProgress / 60)}m
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full rounded-full ${status === "completed" ? "bg-emerald-500" : "bg-primary"}`}
              >
                <motion.div
                  className="h-full w-full bg-white/30"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                />
              </motion.div>
            </div>
          </div>
          
          {/* Day Progress Dots */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Hari {dayProgress}/{maxDays}</span>
            <div className="flex gap-0.5">
              {Array.from({ length: maxDays }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className={`w-1.5 h-1.5 rounded-full ${
                    i < dayProgress 
                      ? status === "completed" ? "bg-emerald-500" : "bg-primary" 
                      : "bg-secondary"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-3"
        >
          {status === "active" ? (
            <Button 
              className="w-full rounded-xl h-10 font-bold text-sm bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
            >
              <Play className="w-4 h-4 mr-1.5" />
              Lanjutkan Testing
              <ChevronRight className="w-4 h-4 ml-auto" />
            </Button>
          ) : status === "completed" ? (
            <Button 
              className="w-full rounded-xl h-10 font-bold text-sm bg-emerald-500 hover:bg-emerald-500/90 text-white shadow-lg"
              disabled
            >
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              Selesai - Reward Diterima
            </Button>
          ) : (
            <Button 
              className="w-full rounded-xl h-10 font-bold text-sm bg-amber-500 hover:bg-amber-500/90 text-white shadow-lg"
              disabled
            >
              <Clock className="w-4 h-4 mr-1.5" />
              Menunggu Approval
            </Button>
          )}
        </motion.div>
      </div>
    </motion.div>
  )
}
