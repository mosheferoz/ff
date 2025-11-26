"use client"

import { useEffect, useRef, useState } from "react"

export function FinalQuoteSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-48 px-6 bg-gradient-to-b from-[#F8E9E9]/30 via-[#F6E9D7]/20 to-[#FFFDF8] relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#EAC7C7] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F6E9D7] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          <p className="font-serif text-4xl md:text-6xl text-[#5A4A4A] leading-tight mb-8 text-balance">
            מגיע לך להרגיש יפה, נינוחה ועטופה
          </p>
          <p className="text-xl md:text-2xl text-[#7A6A6A] leading-relaxed max-w-3xl mx-auto text-pretty">
            לא מדובר בשלמות, אלא בנוכחות. להגיע כפי שאת ולהרגיש שלמה עם הבחירה שלך.
          </p>
        </div>
      </div>
    </section>
  )
}
