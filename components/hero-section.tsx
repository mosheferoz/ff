"use client"

import { Button } from "@/components/ui/button"
import { ImageCard } from "@/components/ui/image-card"
import Image from "next/image"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen w-full overflow-hidden bg-[#FFFDF8]">
      {/* Mobile Background: Full Screen Image */}
      <div className="md:hidden absolute inset-0 z-0">
        <Image
          src="/images/IMG_7550.jpg"
          alt="Bridal elegance"
          fill
          className="object-cover object-top"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
      </div>

      {/* Desktop Layout: Container Grid */}
      <div className="hidden md:flex absolute inset-0 z-10 items-center justify-center">
        <div className="container mx-auto px-6 h-full flex items-center">
          <div className="grid grid-cols-12 gap-8 w-full items-center">
            
            {/* Text Column (Right Side in RTL) */}
            <div 
              className={`col-span-5 flex flex-col items-start z-20 transition-all duration-1000 delay-300 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <h1 className="font-serif text-6xl lg:text-7xl leading-[1.1] mb-8 text-[#5A4A4A] text-right">
                להיות את,
                <br />
                <span className="italic text-[#8A7A7A]">ביום המיוחד שלך</span>
              </h1>
              <p className="text-lg text-[#7A6A6A] mb-10 text-right leading-relaxed max-w-md text-pretty">
                בחירת שמלה אינה ניסיון להפוך למישהי אחרת, אלא הזדמנות להרגיש יפה בדיוק כפי שאת. ללא מסיכות, ללא לחצים.
              </p>
              <Button
                size="lg"
                className="bg-[#5A4A4A] text-white hover:bg-[#4A3A3A] px-10 py-7 text-lg rounded-full transition-all duration-300 shadow-md hover:shadow-xl"
              >
                התחילי את המסע שלך
              </Button>
            </div>

            {/* Spacer */}
            <div className="col-span-1" />

            {/* Image Column (Left Side in RTL) */}
            <div 
              className={`col-span-6 relative h-[85vh] w-full transition-all duration-1000 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
            >
               <ImageCard
                 src="/images/IMG_7550.jpg"
                 alt="Bridal elegance"
                 className="h-full w-full"
                 aspectRatio=""
                 priority
                 imageClassName="object-cover object-top"
               />
               
               {/* Decorative Element */}
               <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-[#EAC7C7]/20 rounded-full blur-3xl -z-10" />
               <div className="absolute top-12 -right-12 w-48 h-48 bg-[#F8E9E9]/40 rounded-full blur-2xl -z-10" />
            </div>
            
          </div>
        </div>
      </div>

      {/* Mobile Content (Overlay) */}
      <div className="md:hidden relative z-10 h-full min-h-screen flex flex-col justify-end px-6 pb-24">
         <div
          className={`transition-all duration-1000 ease-out transform flex flex-col items-start ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="font-serif text-5xl leading-tight mb-4 text-white drop-shadow-lg text-right">
            להיות את,
            <br />
            ביום המיוחד שלך
          </h1>
          <p className="text-lg leading-relaxed mb-8 text-white/90 drop-shadow-md text-right">
            הזדמנות להרגיש יפה בדיוק כפי שאת.
          </p>
          <Button
            size="lg"
            className="w-full bg-[#EAC7C7] text-[#5A4A4A] hover:bg-[#DAB7B7] py-6 text-lg rounded-full shadow-lg"
          >
            התחילי את המסע שלך
          </Button>
        </div>
      </div>
    </section>
  )
}
