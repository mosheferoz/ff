"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"

const galleryItems = [
  { src: "/images/IMG_7547.jpg", title: "אצילות קלאסית", subtitle: "עיצוב נקי ועל-זמני" },
  { src: "/images/IMG_7548.jpg", title: "רומנטיקה עדינה", subtitle: "פרטים קטנים שעושים את ההבדל" },
  { src: "/images/IMG_7549.jpg", title: "זוהר לילי", subtitle: "שמלת ערב שאי אפשר להתעלם ממנה" },
  { src: "/images/IMG_7550.jpg", title: "רגע של שקט", subtitle: "נוחות שמאפשרת לך להיות את" },
  { src: "/images/IMG_7551.jpg", title: "התאמה מושלמת", subtitle: "גזרה שמחמיאה לכל קימור" },
  { src: "/images/IMG_7552.jpg", title: "תחרה יוקרתית", subtitle: "עבודת יד מוקפדת ואיכותית" },
  { src: "/images/IMG_7553.jpg", title: "זרימה טבעית", subtitle: "בדים נושמים ונעימים למגע" },
  { src: "/images/IMG_7554.jpg", title: "קווים נקיים", subtitle: "מינימליזם מתוחכם ומודרני" },
  { src: "/images/IMG_7555.jpg", title: "נגיעה של קסם", subtitle: "אלמנטים ייחודיים בעיצוב אישי" },
  { src: "/images/IMG_7556.jpg", title: "ביטחון ועוצמה", subtitle: "להרגיש הכי יפה ביום שלך" },
  { src: "/images/IMG_7557.jpg", title: "הרמוניה", subtitle: "שילוב מושלם בין נוחות ליופי" },
  { src: "/images/IMG_7558.jpg", title: "השראה מהטבע", subtitle: "טקסטורות רכות ומראה טבעי" },
  { src: "/images/IMG_7559.jpg", title: "סיפור אהבה", subtitle: "שמלה שנשארת איתך בלב" },
]

export function GallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="py-32 px-6 bg-[#FFFDF8]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[#5A4A4A]">הקולקציה שלנו</h2>
          <p className="text-lg text-[#7A6A6A] max-w-2xl mx-auto">
            הצצה לעולם של יופי, דיוק ורגש. כל שמלה היא סיפור בפני עצמו.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`group relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-lg cursor-pointer transition-all duration-700 ease-out hover:shadow-2xl ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image with Zoom Effect */}
              <div className="absolute inset-0 bg-gray-200">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-70 transition-opacity duration-500" />

              {/* Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 pb-10">
                <h3 className="font-serif text-3xl text-white mb-2 font-bold translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {item.title}
                </h3>
                <p className="text-white/90 text-lg font-light translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

