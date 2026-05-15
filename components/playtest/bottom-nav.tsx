"use client"

import { motion } from "framer-motion"
import { Home, ListTodo, Wallet, User, Search } from "lucide-react"

interface BottomNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const tabs = [
  { id: "home", icon: Home, label: "Beranda" },
  { id: "missions", icon: ListTodo, label: "Misi" },
  { id: "explore", icon: Search, label: "Jelajah" },
  { id: "wallet", icon: Wallet, label: "Saldo" },
  { id: "profile", icon: User, label: "Profil" },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="absolute bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border px-2 py-2 pb-6"
    >
      <div className="flex justify-around items-center">
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id
          const Icon = tab.icon
          
          return (
            <motion.button
              key={tab.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-xl transition-all ${
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <motion.div
                animate={isActive ? { 
                  scale: [1, 1.2, 1],
                } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
                {isActive && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                    transition={{ type: "spring", bounce: 0.3 }}
                  />
                )}
              </motion.div>
              <span className={`text-[10px] font-medium ${isActive ? "font-bold" : ""}`}>
                {tab.label}
              </span>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
