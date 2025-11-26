"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

export function BeforeAfterSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleMove = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
      const percent = (x / rect.width) * 100
      setSliderPosition(percent)
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX)
    }
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      handleMove(e.touches[0].clientX)
    }
  }

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-[#FFFDF8]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Before/After Slider */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div
              ref={containerRef}
              className="relative w-full aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl cursor-ew-resize select-none"
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              onTouchMove={handleTouchMove}
            >
              {/* Before image */}
              <div className="absolute inset-0">
                <img src="/woman-trying-on-off-rack-dress-fitting-room-uncert.jpg" alt="" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4 bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                  לפני: שמלה מהקולב
                </div>
              </div>

              {/* After image */}
              <div
                className="absolute inset-0 transition-all duration-100"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img src="/images/IMG_7551.jpg" alt="" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 right-4 bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
                  אחרי: עיצוב בהתאמה אישית
                </div>
              </div>

              {/* Slider handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-xl transition-all duration-100"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#5A4A4A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Quote */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="relative">
              <div className="absolute -left-4 -top-4 text-8xl text-[#EAC7C7]/20 font-serif leading-none">"</div>
              <div className="relative z-10 pl-8">
                <p className="font-serif text-3xl md:text-4xl text-[#5A4A4A] mb-6 leading-tight italic">
                  סוף סוף הרגשתי אני – בלי לנסות להתאים את עצמי לאידיאל יופי של מישהו אחר.
                </p>
                <p className="text-xl text-[#7A6A6A]">
                  ההבדל לא היה רק בשמלה עצמה, אלא בביטחון שהיא העניקה לי.
                </p>
                <div className="mt-8 pt-8 border-t border-[#EAC7C7]/30">
                  <p className="text-lg text-[#7A6A6A]">
                    <span className="font-serif text-[#EAC7C7]">— ג'סיקה</span>, נישאה בספטמבר 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
