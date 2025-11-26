"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const stories = [
  {
    name: "מאיה",
    quote:
      "חששתי שלא אמצא שמלה שתחמיא למבנה גופי. המפגש הראשון שינה הכל – הרגשתי שמקשיבים לי באמת, ולא רק מודדים היקפים.",
    fear: "ביטחון עצמי ודימוי גוף",
  },
  {
    name: "סופי",
    quote:
      "נותרו לי שלושה חודשים בלבד וכולם אמרו שזה בלתי אפשרי. היא הבינה שהזמן שלי לא נועד למרדף, אלא לרגעים עם אבי.",
    fear: "אילוצי זמנים",
  },
  {
    name: "אלנה",
    quote:
      "לא רציתי להיראות כמו 'כלה' גנרית, אלא להיות אני, בגרסה החגיגית ביותר. וזה בדיוק מה שקיבלתי.",
    fear: "נאמנות לעצמי",
  },
  {
    name: "רחל",
    quote:
      "אחרי שמדדתי עשרות שמלות בבוטיקים שונים, הרגשתי מיואשת. כאן התחלנו מאפס – מהחזון שלי, מהגוף שלי ומהסיפור האישי שלי.",
    fear: "התאמה אישית ומדויקת",
  },
]

export function ClientStoriesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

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
    <section id="stories" ref={sectionRef} className="py-32 px-6 bg-gradient-to-b from-[#FFFDF8] to-[#F8E9E9]/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[#5A4A4A]">את לא לבד במסע הזה</h2>
          <p className="text-lg text-[#7A6A6A] max-w-2xl mx-auto">נשים אמיתיות, חששות אמיתיים, ורגעים מרגשים של שינוי</p>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {stories.map((story, index) => (
            <Card
              key={index}
              className={`flex-none w-80 md:w-96 p-8 bg-white/80 backdrop-blur-sm border-[#EAC7C7]/30 rounded-3xl snap-center transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-4">
                <span className="inline-block px-4 py-1 bg-[#F6E9D7] text-[#7A6A6A] text-sm rounded-full">
                  {story.fear}
                </span>
              </div>
              <p className="text-lg text-[#5A4A4A] leading-relaxed mb-6 italic">"{story.quote}"</p>
              <p className="font-serif text-xl text-[#EAC7C7]">— {story.name}</p>
            </Card>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
