"use client"

import { motion } from "framer-motion"
import { 
  Settings, ChevronRight, Bell, Shield, HelpCircle, 
  LogOut, Star, Trophy, Flame, Gift, Medal
} from "lucide-react"
import { AchievementBadge } from "../achievement-badge"
import { Mascot } from "../mascot"
import { BackgroundDecor } from "../background-decor"

interface ProfilePageProps {
  userData: {
    name: string
    email: string
    level: number
    xp: number
    nextLevelXp: number
    streak: number
    totalEarnings: number
    missionsCompleted: number
    joinDate: string
  }
}

const achievements = [
  { icon: "🚀", name: "Pemula", description: "Selesaikan misi pertama", unlocked: true },
  { icon: "🔥", name: "On Fire", description: "7 hari berturut-turut", unlocked: true },
  { icon: "💎", name: "Diamond", description: "100 misi selesai", unlocked: false, progress: 42, maxProgress: 100 },
  { icon: "🏆", name: "Champion", description: "Top 10 minggu ini", unlocked: false, progress: 15, maxProgress: 10 },
  { icon: "⭐", name: "Rising Star", description: "Rating 4.5+", unlocked: true },
  { icon: "🎯", name: "Perfectionist", description: "100% completion rate", unlocked: false, progress: 85, maxProgress: 100 },
]

const menuItems = [
  { icon: Bell, label: "Notifikasi", badge: 3 },
  { icon: Shield, label: "Keamanan Akun" },
  { icon: Star, label: "Nilai Aplikasi" },
  { icon: Gift, label: "Referral & Bonus" },
  { icon: HelpCircle, label: "Bantuan" },
  { icon: Settings, label: "Pengaturan" },
]

export function ProfilePage({ userData }: ProfilePageProps) {
  const levelProgress = (userData.xp / userData.nextLevelXp) * 100

  return (
    <div className="h-full overflow-y-auto pb-24 relative">
      <BackgroundDecor variant="profile" />
      
      {/* Header with Profile */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-b from-primary/20 to-background px-4 pt-10 pb-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-black text-foreground">Profil Saya</h1>
          <motion.button
            whileHover={{ rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-xl bg-card border border-border"
          >
            <Settings className="w-5 h-5 text-foreground" />
          </motion.button>
        </div>
        
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-3xl p-5 shadow-lg border-2 border-border"
        >
          <div className="flex items-center gap-4">
            {/* Avatar with Mascot */}
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="relative"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center overflow-hidden">
                <Mascot mood="happy" size="sm" />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-black text-sm border-2 border-card"
              >
                {userData.level}
              </motion.div>
            </motion.div>
            
            <div className="flex-1">
              <h2 className="text-xl font-black text-foreground">{userData.name}</h2>
              <p className="text-muted-foreground text-sm">{userData.email}</p>
              <p className="text-xs text-muted-foreground mt-1">Bergabung sejak {userData.joinDate}</p>
            </div>
          </div>
          
          {/* Level Progress */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-bold text-primary">Level {userData.level}</span>
              <span className="text-sm text-muted-foreground">{userData.xp} / {userData.nextLevelXp} XP</span>
            </div>
            <div className="h-3 bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${levelProgress}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
              />
            </div>
          </div>
        </motion.div>
        
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl p-3 text-center border border-border"
          >
            <div className="flex justify-center mb-1">
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Flame className="w-6 h-6 text-orange-500" />
              </motion.div>
            </div>
            <p className="text-2xl font-black text-foreground">{userData.streak}</p>
            <p className="text-xs text-muted-foreground">Streak</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-card rounded-2xl p-3 text-center border border-border"
          >
            <div className="flex justify-center mb-1">
              <Trophy className="w-6 h-6 text-accent" />
            </div>
            <p className="text-2xl font-black text-foreground">{userData.missionsCompleted}</p>
            <p className="text-xs text-muted-foreground">Misi</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-card rounded-2xl p-3 text-center border border-border"
          >
            <div className="flex justify-center mb-1">
              <Medal className="w-6 h-6 text-primary" />
            </div>
            <p className="text-lg font-black text-foreground">Rp {(userData.totalEarnings / 1000).toFixed(0)}k</p>
            <p className="text-xs text-muted-foreground">Earning</p>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Achievements Section */}
      <div className="px-4 mt-2">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-foreground">Achievements 🏅</h2>
          <button className="text-primary text-sm font-semibold">Lihat Semua</button>
        </div>
        
        <div className="grid grid-cols-3 gap-2">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <AchievementBadge {...achievement} />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Menu Items */}
      <div className="px-4 mt-6">
        <div className="bg-card rounded-3xl border border-border overflow-hidden">
          {menuItems.map((item, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ backgroundColor: "rgba(139, 92, 246, 0.05)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center gap-4 p-4 border-b border-border last:border-0"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="flex-1 text-left font-medium text-foreground">{item.label}</span>
              {item.badge && (
                <span className="px-2 py-0.5 bg-destructive text-white text-xs font-bold rounded-full">
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </motion.button>
          ))}
        </div>
        
        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-4 flex items-center justify-center gap-2 p-4 bg-destructive/10 rounded-2xl text-destructive font-bold"
        >
          <LogOut className="w-5 h-5" />
          Keluar
        </motion.button>
      </div>
    </div>
  )
}
