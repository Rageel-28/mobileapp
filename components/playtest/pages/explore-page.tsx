"use client"

import { motion } from "framer-motion"
import { Search, Star, Users, Clock, Coins, ChevronRight, Download } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { BackgroundDecor } from "../background-decor"
import Image from "next/image"

const availableMissions = [
  {
    id: 1,
    appName: "Battle Arena",
    appIcon: "⚔️",
    category: "Game",
    developer: "Combat Games",
    reward: 10000,
    duration: 14,
    slots: 5,
    maxSlots: 20,
    rating: 4.8,
    difficulty: "Easy",
    previewImage: "/images/apps/battle-arena.jpg",
    downloads: "500K+"
  },
  {
    id: 2,
    appName: "Photo Editor Pro",
    appIcon: "📸",
    category: "Tools",
    developer: "Creative Labs",
    reward: 10000,
    duration: 14,
    slots: 12,
    maxSlots: 30,
    rating: 4.5,
    difficulty: "Medium",
    previewImage: "/images/apps/photo-editor.jpg",
    downloads: "1M+"
  },
  {
    id: 3,
    appName: "Meditation Daily",
    appIcon: "🧘",
    category: "Health",
    developer: "Wellness Apps",
    reward: 10000,
    duration: 14,
    slots: 8,
    maxSlots: 15,
    rating: 4.9,
    difficulty: "Easy",
    previewImage: "/images/apps/meditation-app.jpg",
    downloads: "200K+"
  },
  {
    id: 4,
    appName: "Crypto Tracker",
    appIcon: "₿",
    category: "Finance",
    developer: "BlockChain Inc",
    reward: 10000,
    duration: 14,
    slots: 2,
    maxSlots: 10,
    rating: 4.3,
    difficulty: "Hard",
    previewImage: "/images/apps/crypto-tracker.jpg",
    downloads: "750K+"
  },
]

const categories = ["Semua", "Game", "Tools", "Health", "Finance", "Social"]

export function ExplorePage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua")
  const [searchQuery, setSearchQuery] = useState("")
  
  const filteredMissions = availableMissions.filter(mission => {
    const matchesCategory = selectedCategory === "Semua" || mission.category === selectedCategory
    const matchesSearch = mission.appName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "text-emerald-600 bg-emerald-500/20"
      case "Medium": return "text-amber-600 bg-amber-500/20"
      case "Hard": return "text-red-600 bg-red-500/20"
      default: return "text-muted-foreground bg-muted"
    }
  }

  return (
    <div className="h-full overflow-y-auto pb-24 relative">
      <BackgroundDecor variant="explore" />
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-40 bg-background/70 backdrop-blur-xl px-4 pt-10 pb-4 bg-gradient-header"
      >
        <h1 className="text-2xl font-black text-foreground mb-4">Jelajahi Misi</h1>
        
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
            placeholder="Cari aplikasi untuk ditest..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-2xl bg-card border-2 border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
          />
        </motion.div>
        
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "bg-card text-muted-foreground border border-border hover:bg-secondary"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>
      
      {/* Available Missions - Play Store Style */}
      <div className="px-4 space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredMissions.length} misi tersedia
          </p>
          <button className="text-sm text-primary font-semibold">
            Urutkan
          </button>
        </div>
        
        {filteredMissions.map((mission, index) => (
          <motion.div
            key={mission.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            className="bg-card rounded-3xl shadow-xl border border-border/50 cursor-pointer overflow-hidden"
          >
            {/* Preview Image Banner */}
            <div className="relative h-44 w-full overflow-hidden">
              <Image
                src={mission.previewImage}
                alt={`${mission.appName} preview`}
                fill
                className="object-cover"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Category Badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-xs font-bold text-foreground shadow-lg">
                {mission.category}
              </div>
              
              {/* Difficulty Badge */}
              <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold shadow-lg ${getDifficultyColor(mission.difficulty)}`}>
                {mission.difficulty}
              </div>
              
              {/* Reward Badge on Image */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-amber-500 text-white text-sm font-bold shadow-lg flex items-center gap-1"
              >
                <Coins className="w-4 h-4" />
                Rp {mission.reward.toLocaleString('id-ID')}
              </motion.div>
              
              {/* Slots Info */}
              <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-medium flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                {mission.maxSlots - mission.slots} slot tersisa
              </div>
            </div>
            
            <div className="p-4">
              <div className="flex gap-3">
                {/* App Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary flex items-center justify-center overflow-hidden shrink-0 border-2 border-primary/20 shadow-md"
                >
                  <span className="text-2xl">{mission.appIcon}</span>
                </motion.div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground text-base">{mission.appName}</h3>
                  <p className="text-muted-foreground text-xs">{mission.developer}</p>
                  
                  {/* Stats Row */}
                  <div className="flex items-center gap-3 mt-1.5">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="text-xs font-medium text-foreground">{mission.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{mission.downloads}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{mission.duration} hari</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Slot Progress Bar */}
              <div className="mt-3">
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(mission.slots / mission.maxSlots) * 100}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
              </div>
              
              {/* Action Button */}
              <Button className="w-full mt-3 rounded-xl h-10 font-bold text-sm bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                Daftar Sekarang
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
