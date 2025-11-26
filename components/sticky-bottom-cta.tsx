"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function StickyBottomCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const threshold = 800

      if (scrollPosition > threshold && !isVisible) {
        setIsVisible(true)
      } else if (scrollPosition <= threshold && isVisible) {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isVisible])

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-400 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="backdrop-blur-lg bg-white/80 border-t border-[#EAC7C7]/30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="font-serif text-xl md:text-2xl text-[#5A4A4A] mb-1">מוכנה להתחיל את המסע?</p>
              <p className="text-sm text-[#7A6A6A]">מספר המקומות מוגבל – ללא התחייבות</p>
            </div>
            <Button
              size="lg"
              className="bg-[#EAC7C7] hover:bg-[#E0B7B7] text-[#5A4A4A] px-10 py-6 text-lg rounded-full transition-all duration-400 hover:scale-105 hover:shadow-xl whitespace-nowrap"
            >
              בדיקת זמינות
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
