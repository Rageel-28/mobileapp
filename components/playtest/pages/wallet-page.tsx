"use client"

import { motion } from "framer-motion"
import { Wallet, ArrowUpRight, ArrowDownLeft, History, Smartphone, Building } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { BackgroundDecor } from "../background-decor"

const transactions = [
  {
    id: 1,
    type: "income",
    title: "Misi Super Puzzle Quest",
    amount: 10000,
    date: "Hari ini, 14:30",
    status: "completed"
  },
  {
    id: 2,
    type: "withdrawal",
    title: "Penarikan ke GoPay",
    amount: -50000,
    date: "Kemarin, 10:15",
    status: "completed"
  },
  {
    id: 3,
    type: "income",
    title: "Misi Finance Tracker Pro",
    amount: 10000,
    date: "2 hari lalu",
    status: "completed"
  },
  {
    id: 4,
    type: "income",
    title: "Misi Cooking Master",
    amount: 10000,
    date: "3 hari lalu",
    status: "completed"
  },
  {
    id: 5,
    type: "withdrawal",
    title: "Penarikan ke DANA",
    amount: -100000,
    date: "1 minggu lalu",
    status: "pending"
  },
]

const withdrawMethods = [
  { id: "gopay", name: "GoPay", icon: Smartphone, color: "bg-green-500" },
  { id: "dana", name: "DANA", icon: Smartphone, color: "bg-blue-500" },
  { id: "ovo", name: "OVO", icon: Smartphone, color: "bg-purple-500" },
  { id: "bank", name: "Bank Transfer", icon: Building, color: "bg-gray-500" },
]

export function WalletPage() {
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const balance = 375000
  const pendingBalance = 125000

  return (
    <div className="h-full overflow-y-auto pb-24 relative">
      <BackgroundDecor variant="wallet" />
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="px-4 pt-10 pb-6"
      >
        <h1 className="text-2xl font-black text-foreground mb-6">Saldo Saya 💰</h1>
        
        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-primary via-primary to-primary/80 rounded-3xl p-6 text-primary-foreground shadow-xl shadow-primary/30 relative overflow-hidden"
        >
          {/* Background decoration */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -left-5 -bottom-5 w-28 h-28 bg-white/10 rounded-full"
          />
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="w-5 h-5" />
              <span className="text-sm opacity-80">Saldo Tersedia</span>
            </div>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
              className="text-4xl font-black mb-4"
            >
              Rp {balance.toLocaleString('id-ID')}
            </motion.div>
            
            <div className="flex items-center gap-2 text-sm opacity-80">
              <span>Pending:</span>
              <span className="font-bold">Rp {pendingBalance.toLocaleString('id-ID')}</span>
            </div>
          </div>
        </motion.div>
        
        {/* Action Buttons */}
        <div className="flex gap-3 mt-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex-1"
          >
            <Button 
              onClick={() => setShowWithdrawModal(true)}
              className="w-full h-14 rounded-2xl bg-card hover:bg-secondary text-foreground border-2 border-border font-bold text-base shadow-lg"
            >
              <ArrowUpRight className="w-5 h-5 mr-2 text-primary" />
              Tarik Saldo
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex-1"
          >
            <Button 
              className="w-full h-14 rounded-2xl bg-card hover:bg-secondary text-foreground border-2 border-border font-bold text-base shadow-lg"
            >
              <History className="w-5 h-5 mr-2 text-primary" />
              Riwayat
            </Button>
          </motion.div>
        </div>
      </motion.div>
      
      {/* Withdrawal Methods */}
      {showWithdrawModal && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 mb-6"
        >
          <div className="bg-card rounded-3xl p-4 border-2 border-border shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground">Pilih Metode Penarikan</h3>
              <button 
                onClick={() => setShowWithdrawModal(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {withdrawMethods.map((method, index) => (
                <motion.button
                  key={method.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-secondary/50 hover:bg-secondary border border-border transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl ${method.color} flex items-center justify-center`}>
                    <method.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-foreground">{method.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
      
      {/* Transaction History */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Transaksi Terakhir</h2>
          <button className="text-primary text-sm font-semibold">
            Lihat Semua →
          </button>
        </div>
        
        <div className="space-y-3">
          {transactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-4 p-4 bg-card rounded-2xl border border-border cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                transaction.type === "income" 
                  ? "bg-success/20 text-success" 
                  : "bg-destructive/20 text-destructive"
              }`}>
                {transaction.type === "income" 
                  ? <ArrowDownLeft className="w-6 h-6" />
                  : <ArrowUpRight className="w-6 h-6" />
                }
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground truncate">{transaction.title}</p>
                <p className="text-sm text-muted-foreground">{transaction.date}</p>
              </div>
              
              <div className="text-right">
                <p className={`font-bold ${
                  transaction.amount > 0 ? "text-success" : "text-foreground"
                }`}>
                  {transaction.amount > 0 ? "+" : ""}Rp {Math.abs(transaction.amount).toLocaleString('id-ID')}
                </p>
                {transaction.status === "pending" && (
                  <span className="text-xs text-warning font-medium">Pending</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
