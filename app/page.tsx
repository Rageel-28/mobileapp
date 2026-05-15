"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { MobileFrame } from "@/components/playtest/mobile-frame"
import { BottomNav } from "@/components/playtest/bottom-nav"
import { HomePage } from "@/components/playtest/pages/home-page"
import { MissionsPage } from "@/components/playtest/pages/missions-page"
import { ExplorePage } from "@/components/playtest/pages/explore-page"
import { WalletPage } from "@/components/playtest/pages/wallet-page"
import { ProfilePage } from "@/components/playtest/pages/profile-page"
import { TestingDetailPage } from "@/components/playtest/pages/testing-detail-page"
import { ConfettiEffect } from "@/components/playtest/confetti-effect"

// Mock user data
const mockUserData = {
  name: "Budi Tester",
  email: "budi@playtest.id",
  level: 12,
  xp: 2450,
  nextLevelXp: 3000,
  balance: 375000,
  streak: 7,
  missionsActive: 3,
  missionsCompleted: 42,
  totalEarnings: 4250000,
  joinDate: "Januari 2026"
}

// Mock mission for detail view
const mockMission = {
  id: 1,
  appName: "Super Puzzle Quest",
  appIcon: "🧩",
  developer: "GameDev Studio",
  packageName: "com.gamedev.superpuzzle",
  progress: 90,
  maxProgress: 180,
  dayProgress: 5,
  maxDays: 14,
  reward: 10000,
  status: "active" as const,
  dailyProgress: [180, 180, 180, 180, 90, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  previewImage: "/images/apps/puzzle-game.jpg",
  rating: 4.8,
  downloads: "50K+"
}

export default function PlayTestMobileApp() {
  const [activeTab, setActiveTab] = useState("home")
  const [showConfetti, setShowConfetti] = useState(false)
  const [showMissionDetail, setShowMissionDetail] = useState(false)

  const handleMissionTap = (missionId: number) => {
    if (missionId === 1) {
      setShowMissionDetail(true)
    }
  }

  const handleBackFromDetail = () => {
    setShowMissionDetail(false)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  }

  return (
    <>
      <ConfettiEffect trigger={showConfetti} />
      
      <MobileFrame>
        <AnimatePresence mode="wait">
          {showMissionDetail ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <TestingDetailPage 
                mission={mockMission}
                onBack={handleBackFromDetail}
              />
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === "home" && (
                <HomePage 
                  userData={mockUserData} 
                  onMissionTap={handleMissionTap}
                />
              )}
              {activeTab === "missions" && <MissionsPage />}
              {activeTab === "explore" && <ExplorePage />}
              {activeTab === "wallet" && <WalletPage />}
              {activeTab === "profile" && (
                <ProfilePage userData={mockUserData} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
        
        {!showMissionDetail && (
          <BottomNav 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
          />
        )}
      </MobileFrame>
    </>
  )
}
