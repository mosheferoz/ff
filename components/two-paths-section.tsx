"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ImageCard } from "@/components/ui/image-card"
import { useEffect, useRef, useState } from "react"

export function TwoPathsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-gradient-to-b from-[#FFFDF8] via-[#F8E9E9]/20 to-[#FFFDF8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[#5A4A4A]">שני מסלולים, חוויה אחת</h2>
          <p className="text-lg text-[#7A6A6A] max-w-2xl mx-auto">
            בין אם מדובר ביום חתונתך או באירוע ערב יוקרתי, המסע הוא אישי, מוקפד ומותאם רק לך.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Bridal Path */}
          <Card
            className={`relative p-10 bg-white border-2 border-[#EAC7C7]/30 rounded-3xl transition-all duration-400 cursor-pointer overflow-hidden ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            } ${hoveredCard === "bridal" ? "shadow-2xl scale-[1.02] border-[#EAC7C7]" : "shadow-lg"}`}
            onMouseEnter={() => setHoveredCard("bridal")}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              transform:
                hoveredCard === "bridal" ? "perspective(1000px) rotateY(-2deg)" : "perspective(1000px) rotateY(0deg)",
            }}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br from-[#F8E9E9]/0 to-[#EAC7C7]/20 transition-opacity duration-400 ${hoveredCard === "bridal" ? "opacity-100" : "opacity-0"}`}
            />

            <div className="relative z-10">
              <div className="mb-6">
                <ImageCard
                  src="/images/IMG_7548.jpg"
                  className="w-full h-64 aspect-auto"
                  imageClassName="rounded-2xl"
                  aspectRatio=""
                />
              </div>
              <h3 className="font-serif text-3xl mb-4 text-[#5A4A4A]">כלות</h3>
              <p className="text-[#7A6A6A] leading-relaxed mb-6">
                יום החתונה הוא שיאו של סיפור האהבה שלך. השמלה צריכה לשקף את הרגע המיוחד, להיות נוחה ולתת לך להרגיש הכי את שאפשר. נעצב יחד שמלה שתכבד את המעמד ותרגש אותך.
              </p>
              <Button
                variant="outline"
                className="w-full border-[#EAC7C7] text-[#5A4A4A] hover:bg-[#F8E9E9] transition-all duration-400 bg-transparent"
              >
                לעיצובי כלות
              </Button>
            </div>
          </Card>

          {/* Evening Path */}
          <Card
            className={`relative p-10 bg-white border-2 border-[#EAC7C7]/30 rounded-3xl transition-all duration-400 cursor-pointer overflow-hidden ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            } ${hoveredCard === "evening" ? "shadow-2xl scale-[1.02] border-[#EAC7C7]" : "shadow-lg"}`}
            onMouseEnter={() => setHoveredCard("evening")}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              transform:
                hoveredCard === "evening" ? "perspective(1000px) rotateY(2deg)" : "perspective(1000px) rotateY(0deg)",
              transitionDelay: "100ms",
            }}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br from-[#F6E9D7]/0 to-[#EAC7C7]/20 transition-opacity duration-400 ${hoveredCard === "evening" ? "opacity-100" : "opacity-0"}`}
            />

            <div className="relative z-10">
              <div className="mb-6">
                <ImageCard
                  src="/images/IMG_7549.jpg"
                  className="w-full h-64 aspect-auto"
                  imageClassName="rounded-2xl"
                  aspectRatio=""
                />
              </div>
              <h3 className="font-serif text-3xl mb-4 text-[#5A4A4A]">ערב</h3>
              <p className="text-[#7A6A6A] leading-relaxed mb-6">
                בין אם לנשף, יום הולדת עגול או כל אירוע חגיגי אחר – מגיע לך להרגיש זוהרת ונינוחה. אנו ניצור עבורך שמלה שתחמיא לך ותזוז איתך, בהתאמה מושלמת.
              </p>
              <Button
                variant="outline"
                className="w-full border-[#EAC7C7] text-[#5A4A4A] hover:bg-[#F8E9E9] transition-all duration-400 bg-transparent"
              >
                לעיצובי ערב
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
