"use client"

import { useEffect, useRef, useState } from "react"

export function ReassuranceSection() {
  const [isVisible, setIsVisible] = useState(false)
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
    <section id="reassurance" ref={sectionRef} className="py-32 px-6 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Text content */}
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[#5A4A4A] leading-tight">
            קחי את הזמן, בלי לחץ
          </h2>
          <p className="text-lg text-[#7A6A6A] leading-relaxed mb-6">
            אין שום לחץ לקבל החלטה מיידית. נתחיל בשיחה אישית ורגועה, ללא כל התחייבות מצדך.
          </p>
          <p className="text-lg text-[#7A6A6A] leading-relaxed">
            מטרת הפגישה הראשונה היא להכיר אותך, לשמוע את הסיפור שלך ולהבין מה גורם לך להרגיש יפה ובנוח.
          </p>
        </div>

        {/* Image */}
        <div
          className={`transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}
        >
          <div className="relative rounded-3xl overflow-hidden shadow-xl">
            <img src="/images/IMG_7550.jpg" alt="" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
