"use client"

import { motion } from "framer-motion"
import { 
  ArrowLeft, Clock, Calendar, Coins, Play, Pause, 
  CheckCircle2, ExternalLink, Info, Star, Download
} from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Mascot } from "../mascot"
import Image from "next/image"

interface TestingDetailPageProps {
  mission: {
    id: number
    appName: string
    appIcon: string
    developer: string
    packageName: string
    progress: number
    maxProgress: number
    dayProgress: number
    maxDays: number
    reward: number
    status: "active" | "completed" | "pending"
    dailyProgress: number[]
    previewImage?: string
    rating?: number
    downloads?: string
  }
  onBack: () => void
}

export function TestingDetailPage({ mission, onBack }: TestingDetailPageProps) {
  const [isTracking, setIsTracking] = useState(false)
  const [currentTime, setCurrentTime] = useState(mission.progress)
  
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTracking) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= mission.maxProgress) {
            setIsTracking(false)
            return mission.maxProgress
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isTracking, mission.maxProgress])

  const progressPercent = (currentTime / mission.maxProgress) * 100
  const isComplete = currentTime >= mission.maxProgress

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="h-full overflow-y-auto pb-8 bg-background">
      {/* Header with Preview Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative"
      >
        {/* Preview Image Banner */}
        {mission.previewImage && (
          <div className="relative h-52 w-full overflow-hidden">
            <Image
              src={mission.previewImage}
              alt={`${mission.appName} preview`}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          </div>
        )}
        
        {/* Back Button - Floating */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="absolute top-10 left-4 p-2 rounded-xl bg-black/30 backdrop-blur-sm border border-white/20 z-10"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </motion.button>
        
        {/* App Info Card - Overlapping */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mx-4 bg-card rounded-3xl p-5 shadow-xl border-2 border-border relative ${mission.previewImage ? "-mt-16" : "mt-10"}`}
        >
          <div className="flex gap-4">
            <motion.div
              animate={{ rotate: [0, -5, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center text-3xl shrink-0 border-2 border-primary/20 shadow-lg"
            >
              {mission.appIcon}
            </motion.div>
            
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-black text-foreground truncate">{mission.appName}</h2>
              <p className="text-muted-foreground text-sm">{mission.developer}</p>
              
              {/* Rating & Downloads */}
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-medium text-foreground">{mission.rating || 4.5}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{mission.downloads || "50K+"}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Reward Badge */}
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-500/20">
              <Coins className="w-4 h-4 text-amber-500" />
              <span className="text-amber-600 font-bold text-sm">Rp {mission.reward.toLocaleString('id-ID')}</span>
            </div>
            <span className="text-xs text-muted-foreground font-mono">{mission.packageName}</span>
          </div>
        </motion.div>
      </motion.div>
      
      <div className="px-4 space-y-5">
        {/* Live Tracking Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-primary via-primary to-primary/80 rounded-3xl p-6 text-primary-foreground shadow-xl shadow-primary/30 relative overflow-hidden"
        >
          {/* Background animation */}
          {isTracking && (
            <>
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 bg-white/10 rounded-3xl"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute -right-10 -top-10 w-32 h-32 border-4 border-white/20 rounded-full"
              />
            </>
          )}
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <motion.div
                  animate={isTracking ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className={`w-3 h-3 rounded-full ${isTracking ? "bg-success" : "bg-white/50"}`}
                />
                <span className="font-bold">
                  {isTracking ? "Tracking Aktif" : isComplete ? "Selesai Hari Ini!" : "Auto-Tracking"}
                </span>
              </div>
              
              <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full">
                <Clock className="w-4 h-4" />
                <span className="font-bold">Hari {mission.dayProgress}/{mission.maxDays}</span>
              </div>
            </div>
            
            {/* Timer Display */}
            <div className="text-center py-4">
              <motion.div
                key={currentTime}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="text-6xl font-black tracking-wider"
              >
                {formatTime(currentTime)}
              </motion.div>
              <p className="text-sm opacity-80 mt-1">dari {formatTime(mission.maxProgress)} target</p>
            </div>
            
            {/* Progress Bar */}
            <div className="h-4 bg-white/20 rounded-full overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className={`h-full rounded-full ${isComplete ? "bg-success" : "bg-white"}`}
              >
                {!isComplete && isTracking && (
                  <motion.div
                    className="h-full w-full bg-gradient-to-r from-transparent via-white/50 to-transparent"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  />
                )}
              </motion.div>
            </div>
            
            {/* Action Button */}
            {!isComplete ? (
              <Button
                onClick={() => setIsTracking(!isTracking)}
                className={`w-full h-14 rounded-2xl font-bold text-lg shadow-lg ${
                  isTracking 
                    ? "bg-white/20 hover:bg-white/30 text-primary-foreground" 
                    : "bg-white hover:bg-white/90 text-primary"
                }`}
              >
                {isTracking ? (
                  <>
                    <Pause className="w-6 h-6 mr-2" />
                    Pause Tracking
                  </>
                ) : (
                  <>
                    <Play className="w-6 h-6 mr-2" />
                    Mulai Tracking
                  </>
                )}
              </Button>
            ) : (
              <Button
                disabled
                className="w-full h-14 rounded-2xl font-bold text-lg bg-success text-success-foreground"
              >
                <CheckCircle2 className="w-6 h-6 mr-2" />
                Target Hari Ini Tercapai!
              </Button>
            )}
          </div>
        </motion.div>
        
        {/* Mascot Message */}
        {isTracking && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center"
          >
            <Mascot 
              mood="excited" 
              size="sm" 
              message="Bagus! Terus mainkan aplikasinya!" 
            />
          </motion.div>
        )}
        
        {/* 14 Days Progress Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-3xl p-5 border-2 border-border"
        >
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-foreground">Progress 14 Hari</h3>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 14 }).map((_, i) => {
              const dayNum = i + 1
              const isCompleted = i < mission.dayProgress
              const isToday = i === mission.dayProgress - 1
              const progress = mission.dailyProgress[i] || 0
              
              return (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center text-xs font-bold relative ${
                    isCompleted 
                      ? "bg-success/20 text-success border-2 border-success/30" 
                      : isToday
                        ? "bg-primary/20 text-primary border-2 border-primary"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  <span>{dayNum}</span>
                  {isCompleted && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <CheckCircle2 className="w-3 h-3 absolute -top-1 -right-1 text-success bg-card rounded-full" />
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>
          
          <div className="flex items-center justify-center gap-4 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-success/20 border border-success/30" />
              <span>Selesai</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-primary/20 border border-primary" />
              <span>Hari Ini</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded bg-secondary" />
              <span>Belum</span>
            </div>
          </div>
        </motion.div>
        
        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-secondary/50 rounded-2xl p-4 border border-border"
        >
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p className="font-semibold text-foreground mb-1">Cara Kerja Auto-Tracking:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Buka aplikasi yang sedang ditest</li>
                <li>Gunakan aplikasi seperti biasa</li>
                <li>Sistem akan otomatis melacak durasi penggunaan</li>
                <li>Capai target harian 3 menit selama 14 hari</li>
              </ol>
            </div>
          </div>
        </motion.div>
        
        {/* Open App Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button 
            className="w-full h-14 rounded-2xl font-bold text-base bg-secondary hover:bg-secondary/80 text-secondary-foreground border-2 border-border"
          >
            <ExternalLink className="w-5 h-5 mr-2" />
            Buka Aplikasi di Play Store
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
