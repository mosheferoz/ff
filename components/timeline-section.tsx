"use client"

import { useEffect, useRef, useState } from "react"

const steps = [
  {
    number: 1,
    title: "פגישת היכרות",
    description: "שיחה נינוחה על החזון, החששות ועל התחושה שתרצי להקרין ביום המיוחד.",
  },
  {
    number: 2,
    title: "תכנון ועיצוב",
    description: "ניצור סקיצות מותאמות אישית למבנה גופך ולסגנונך האישי, תוך הקשבה מלאה לרצונותייך.",
  },
  {
    number: 3,
    title: "מדידה ראשונה",
    description: "הרגע בו השמלה מתחילה לקרום עור וגידים. נמדוד, נרגיש ונדייק את התחושה.",
  },
  {
    number: 4,
    title: "דיוקים והתאמות",
    description: "נבצע התאמות עדינות כדי להבטיח נוחות מושלמת והתאמה מלאה לחזון שלך.",
  },
  {
    number: 5,
    title: "השמלה שלך מוכנה",
    description: "ברגע שהיא תהיה מוכנה, תרגישי זאת מיד – לא רק יפה, אלא שלמה עם עצמך.",
  },
]

export function TimelineSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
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

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % steps.length)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isVisible])

  return (
    <section id="timeline" ref={sectionRef} className="py-32 px-6 bg-gradient-to-b from-[#FFFDF8] to-[#F8E9E9]/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[#5A4A4A]">המסע שלך, שלב אחר שלב</h2>
          <p className="text-lg text-[#7A6A6A] max-w-2xl mx-auto">
            תהליך היצירה מחושב ואישי, ללא לחץ, עם המון תשומת לב לכל פרט ופרט.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting line */}
            <div className="absolute top-10 left-0 right-0 h-0.5 bg-[#EAC7C7]/30">
              <div
                className="h-full bg-[#EAC7C7] transition-all duration-1000"
                style={{ width: isVisible ? `${(activeStep / (steps.length - 1)) * 100}%` : "0%" }}
              />
            </div>

            {/* Steps */}
            <div className="relative grid grid-cols-5 gap-4">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Number circle */}
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center font-serif text-2xl transition-all duration-400 ${
                      index <= activeStep
                        ? "bg-[#EAC7C7] text-white shadow-lg scale-110"
                        : "bg-white text-[#7A6A6A] border-2 border-[#EAC7C7]/30"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Content */}
                  <div className="mt-8 text-center">
                    <h3 className="font-serif text-xl mb-2 text-[#5A4A4A]">{step.title}</h3>
                    <p className="text-sm text-[#7A6A6A] leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex gap-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Number and line */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center font-serif text-xl transition-all duration-400 ${
                    index <= activeStep
                      ? "bg-[#EAC7C7] text-white shadow-lg"
                      : "bg-white text-[#7A6A6A] border-2 border-[#EAC7C7]/30"
                  }`}
                >
                  {step.number}
                </div>
                {index < steps.length - 1 && <div className="w-0.5 h-full bg-[#EAC7C7]/30 mt-2" />}
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <h3 className="font-serif text-2xl mb-2 text-[#5A4A4A]">{step.title}</h3>
                <p className="text-[#7A6A6A] leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
