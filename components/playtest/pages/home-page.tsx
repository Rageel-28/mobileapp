"use client"

import { motion } from "framer-motion"
import { Bell, Coins, Trophy, Gamepad2, TrendingUp } from "lucide-react"
import { Mascot } from "../mascot"
import { StatsCard } from "../stats-card"
import { DailyGoal } from "../daily-goal"
import { MissionCard } from "../mission-card"
import { StreakBadge } from "../streak-badge"
import { BackgroundDecor } from "../background-decor"

interface HomePageProps {
  userData: {
    name: string
    level: number
    xp: number
    nextLevelXp: number
    balance: number
    streak: number
    missionsActive: number
    missionsCompleted: number
  }
  onMissionTap?: (missionId: number) => void
}

export function HomePage({ userData, onMissionTap }: HomePageProps) {
  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Selamat Pagi"
    if (hour < 15) return "Selamat Siang"
    if (hour < 18) return "Selamat Sore"
    return "Selamat Malam"
  }

  return (
    <div className="h-full overflow-y-auto pb-24 relative">
      <BackgroundDecor variant="home" />
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-40 bg-background/70 backdrop-blur-xl px-4 pt-10 pb-4 bg-gradient-header"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-sm">{greeting()},</p>
            <h1 className="text-2xl font-black text-foreground">{userData.name} 👋</h1>
          </div>
          <div className="flex items-center gap-3">
            <StreakBadge streak={userData.streak} />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-2 rounded-xl bg-card border border-border"
            >
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full text-[10px] text-white font-bold flex items-center justify-center">
                3
              </span>
            </motion.button>
          </div>
        </div>
        
        {/* Level Progress */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4"
        >
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="font-bold text-primary">Level {userData.level}</span>
            <span className="text-muted-foreground">{userData.xp}/{userData.nextLevelXp} XP</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(userData.xp / userData.nextLevelXp) * 100}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
      
      <div className="px-4 space-y-5">
        {/* Mascot Greeting */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <Mascot 
            mood="happy" 
            size="md" 
            message="Ayo raih target harianmu!" 
          />
        </motion.div>
        
        {/* Daily Goal */}
        <DailyGoal 
          current={45}
          target={60}
          xpEarned={225}
        />
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <StatsCard 
            icon={<Coins className="w-5 h-5" />}
            label="Saldo"
            value={`Rp ${userData.balance.toLocaleString('id-ID')}`}
            color="accent"
            delay={0.1}
          />
          <StatsCard 
            icon={<Trophy className="w-5 h-5" />}
            label="Misi Selesai"
            value={userData.missionsCompleted}
            subtext="Total selesai"
            color="success"
            delay={0.2}
          />
          <StatsCard 
            icon={<Gamepad2 className="w-5 h-5" />}
            label="Misi Aktif"
            value={userData.missionsActive}
            subtext="Sedang ditest"
            color="primary"
            delay={0.3}
          />
          <StatsCard 
            icon={<TrendingUp className="w-5 h-5" />}
            label="Ranking"
            value="#42"
            subtext="Minggu ini"
            color="warning"
            delay={0.4}
          />
        </div>
        
        {/* Active Missions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Misi Aktif</h2>
            <motion.button
              whileHover={{ x: 5 }}
              className="text-primary text-sm font-semibold"
            >
              Lihat Semua →
            </motion.button>
          </div>
          
          <div className="space-y-3">
            <MissionCard
              id={1}
              appName="Super Puzzle Quest"
              appIcon="🧩"
              developer="GameDev Studio"
              progress={90}
              maxProgress={180}
              dayProgress={5}
              maxDays={14}
              reward={10000}
              status="active"
              previewImage="/images/apps/puzzle-game.jpg"
              rating={4.8}
              downloads="50K+"
              onTap={() => onMissionTap?.(1)}
            />
            
            <MissionCard
              id={2}
              appName="Finance Tracker Pro"
              appIcon="💰"
              developer="FinTech Labs"
              progress={180}
              maxProgress={180}
              dayProgress={14}
              maxDays={14}
              reward={10000}
              status="completed"
              previewImage="/images/apps/finance-tracker.jpg"
              rating={4.5}
              downloads="100K+"
              onTap={() => onMissionTap?.(2)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
