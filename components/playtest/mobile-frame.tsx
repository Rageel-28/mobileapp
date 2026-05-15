"use client"

import { ReactNode } from "react"

interface MobileFrameProps {
  children: ReactNode
}

export function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-primary/20 via-background to-secondary/30 p-4">
      {/* Phone Frame */}
      <div className="relative w-full max-w-[390px] h-[844px] bg-card rounded-[3rem] shadow-2xl overflow-hidden border-[12px] border-foreground/10">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground/10 rounded-b-2xl z-50" />
        
        {/* Screen Content */}
        <div className="relative w-full h-full overflow-hidden bg-background">
          {children}
        </div>
        
        {/* Home Indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-foreground/20 rounded-full" />
      </div>
    </div>
  )
}
