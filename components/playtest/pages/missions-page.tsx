"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Search } from "lucide-react"
import { MissionCard } from "../mission-card"
import { BackgroundDecor } from "../background-decor"

const mockMissions = [
  {
    id: 1,
    appName: "Super Puzzle Quest",
    appIcon: "🧩",
    developer: "GameDev Studio",
    progress: 90,
    maxProgress: 180,
    dayProgress: 5,
    maxDays: 14,
    reward: 10000,
    status: "active" as const,
    previewImage: "/images/apps/puzzle-game.jpg",
    rating: 4.8,
    downloads: "50K+"
  },
  {
    id: 2,
    appName: "Finance Tracker Pro",
    appIcon: "💰",
    developer: "FinTech Labs",
    progress: 180,
    maxProgress: 180,
    dayProgress: 14,
    maxDays: 14,
    reward: 10000,
    status: "completed" as const,
    previewImage: "/images/apps/finance-tracker.jpg",
    rating: 4.5,
    downloads: "100K+"
  },
  {
    id: 3,
    appName: "Cooking Master",
    appIcon: "🍳",
    developer: "Food Games Inc",
    progress: 0,
    maxProgress: 180,
    dayProgress: 0,
    maxDays: 14,
    reward: 10000,
    status: "pending" as const,
    previewImage: "/images/apps/cooking-game.jpg",
    rating: 4.7,
    downloads: "25K+"
  },
  {
    id: 4,
    appName: "Space Runner X",
    appIcon: "🚀",
    developer: "Galaxy Studios",
    progress: 120,
    maxProgress: 180,
    dayProgress: 8,
    maxDays: 14,
    reward: 10000,
    status: "active" as const,
    previewImage: "/images/apps/space-runner.jpg",
    rating: 4.6,
    downloads: "75K+"
  },
  {
    id: 5,
    appName: "Meditation Daily",
    appIcon: "🧘",
    developer: "Wellness Apps",
    progress: 180,
    maxProgress: 180,
    dayProgress: 14,
    maxDays: 14,
    reward: 10000,
    status: "completed" as const,
    previewImage: "/images/apps/meditation-app.jpg",
    rating: 4.9,
    downloads: "200K+"
  }
]

type FilterType = "all" | "active" | "completed" | "pending"

const filterTabs: { id: FilterType; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "active", label: "Aktif" },
  { id: "completed", label: "Selesai" },
  { id: "pending", label: "Pending" },
]

export function MissionsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [searchQuery, setSearchQuery] = useState("")
  
  const filteredMissions = mockMissions.filter(mission => {
    const matchesFilter = activeFilter === "all" || mission.status === activeFilter
    const matchesSearch = mission.appName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="h-full overflow-y-auto pb-24 relative">
      <BackgroundDecor variant="home" />
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-40 bg-background/70 backdrop-blur-xl px-4 pt-10 pb-4 bg-gradient-header"
      >
        <h1 className="text-2xl font-black text-foreground mb-4">Misi Saya 🎯</h1>
        
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative mb-4"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Cari misi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-2xl bg-card border-2 border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
          />
        </motion.div>
        
        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {filterTabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${
                activeFilter === tab.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "bg-card text-muted-foreground border border-border hover:bg-secondary"
              }`}
            >
              {tab.label}
              {tab.id !== "all" && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-white/20 text-xs">
                  {mockMissions.filter(m => m.status === tab.id).length}
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
      
      {/* Mission List */}
      <div className="px-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredMissions.length > 0 ? (
            filteredMissions.map((mission, index) => (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <MissionCard {...mission} />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <p className="text-6xl mb-4">🔍</p>
              <p className="text-muted-foreground font-medium">
                Tidak ada misi ditemukan
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
