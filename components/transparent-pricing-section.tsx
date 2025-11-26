"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useEffect, useRef, useState } from "react"

export function TransparentPricingSection() {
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
    <section id="pricing" ref={sectionRef} className="py-32 px-6 bg-[#FFFDF8]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-[#5A4A4A]">שקיפות מלאה</h2>
          <p className="text-lg text-[#7A6A6A] max-w-2xl mx-auto">
            אנו מכבדים את התקציב שלך. ללא הפתעות וללא אותיות קטנות – שקיפות מלאה מהרגע הראשון.
          </p>
        </div>

        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="consultation" className="bg-white rounded-2xl px-6 border-[#EAC7C7]/30">
              <AccordionTrigger className="text-lg text-[#5A4A4A] hover:text-[#EAC7C7] transition-colors py-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#F8E9E9] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#EAC7C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                      />
                    </svg>
                  </div>
                  <span>פגישת ייעוץ</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-[#7A6A6A] pt-2 pb-6 pl-14">
                פגישת הייעוץ היא ללא עלות וללא התחייבות. נקדיש זמן להבנת החזון, לוח הזמנים והתקציב שלך.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="design" className="bg-white rounded-2xl px-6 border-[#EAC7C7]/30">
              <AccordionTrigger className="text-lg text-[#5A4A4A] hover:text-[#EAC7C7] transition-colors py-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#F8E9E9] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#EAC7C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                      />
                    </svg>
                  </div>
                  <span>תהליך העיצוב והסקיצות</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-[#7A6A6A] pt-2 pb-6 pl-14">
                לאחר שתבחרי להמשיך איתנו, ניצור סקיצות מותאמות אישית על בסיס גופך, העדפותייך והסיפור שלך. שלב זה כולל שיתוף פעולה מלא עד לדיוק מושלם.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="gown" className="bg-white rounded-2xl px-6 border-[#EAC7C7]/30">
              <AccordionTrigger className="text-lg text-[#5A4A4A] hover:text-[#EAC7C7] transition-colors py-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#F8E9E9] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#EAC7C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                    </svg>
                  </div>
                  <span>תפירת השמלה</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-[#7A6A6A] pt-2 pb-6 pl-14">
                טווח המחירים נע בין $3,500 ל-$8,500, בהתאם לסוג הבד, עבודת היד ומורכבות העיצוב. נגדיר את התקציב יחד בפגישה הראשונה ונעמוד בו – ללא חריגות.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="fittings" className="bg-white rounded-2xl px-6 border-[#EAC7C7]/30">
              <AccordionTrigger className="text-lg text-[#5A4A4A] hover:text-[#EAC7C7] transition-colors py-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#F8E9E9] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#EAC7C7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <span>מדידות והתאמות</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-[#7A6A6A] pt-2 pb-6 pl-14">
                כל המדידות והתיקונים כלולים במחיר. נמשיך בתהליך עד שתהיי מרוצה לחלוטין, ללא תוספת תשלום.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  )
}
