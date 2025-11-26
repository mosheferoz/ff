"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Accessibility,
  X,
  ZoomIn,
  ZoomOut,
  Contrast,
  Link2,
  MousePointer2,
  Pause,
  RotateCcw,
  Eye,
  Type,
  Focus,
  Glasses,
} from "lucide-react"

interface AccessibilitySettings {
  fontSize: number
  highContrast: boolean
  grayscale: boolean
  highlightLinks: boolean
  bigCursor: boolean
  pauseAnimations: boolean
  readingGuide: boolean
  dyslexiaFont: boolean
  focusHighlight: boolean
}

const defaultSettings: AccessibilitySettings = {
  fontSize: 100,
  highContrast: false,
  grayscale: false,
  highlightLinks: false,
  bigCursor: false,
  pauseAnimations: false,
  readingGuide: false,
  dyslexiaFont: false,
  focusHighlight: false,
}

export function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings)
  const [mouseY, setMouseY] = useState(0)

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("accessibility-settings")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setSettings(parsed)
        applySettings(parsed)
      } catch (e) {
        console.error("Failed to parse accessibility settings")
      }
    }
  }, [])

  // Save settings to localStorage and apply them
  const updateSettings = useCallback((newSettings: AccessibilitySettings) => {
    setSettings(newSettings)
    localStorage.setItem("accessibility-settings", JSON.stringify(newSettings))
    applySettings(newSettings)
  }, [])

  // Apply settings to the document
  const applySettings = (s: AccessibilitySettings) => {
    const html = document.documentElement
    // Apply to main content only, not the whole body (to protect the widget)
    const mainContent = document.getElementById("main-content") || document.querySelector("main") || document.body

    // Font size
    html.style.fontSize = `${s.fontSize}%`

    // High contrast - apply to main content only
    if (s.highContrast) {
      mainContent.classList.add("accessibility-high-contrast")
    } else {
      mainContent.classList.remove("accessibility-high-contrast")
    }

    // Grayscale - apply to main content only
    if (s.grayscale) {
      mainContent.classList.add("accessibility-grayscale")
    } else {
      mainContent.classList.remove("accessibility-grayscale")
    }

    // Highlight links - apply to main content only
    if (s.highlightLinks) {
      mainContent.classList.add("accessibility-highlight-links")
    } else {
      mainContent.classList.remove("accessibility-highlight-links")
    }

    // Big cursor - apply to main content only
    if (s.bigCursor) {
      mainContent.classList.add("accessibility-big-cursor")
    } else {
      mainContent.classList.remove("accessibility-big-cursor")
    }

    // Pause animations - apply to main content only
    if (s.pauseAnimations) {
      mainContent.classList.add("accessibility-pause-animations")
    } else {
      mainContent.classList.remove("accessibility-pause-animations")
    }

    // Reading guide - handled separately with mouse tracking
    if (s.readingGuide) {
      mainContent.classList.add("accessibility-reading-guide")
    } else {
      mainContent.classList.remove("accessibility-reading-guide")
    }

    // Dyslexia font - apply to main content only
    if (s.dyslexiaFont) {
      mainContent.classList.add("accessibility-dyslexia-font")
    } else {
      mainContent.classList.remove("accessibility-dyslexia-font")
    }

    // Focus highlight - apply to main content only
    if (s.focusHighlight) {
      mainContent.classList.add("accessibility-focus-highlight")
    } else {
      mainContent.classList.remove("accessibility-focus-highlight")
    }
  }

  // Reading guide mouse tracking
  useEffect(() => {
    if (!settings.readingGuide) return

    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [settings.readingGuide])

  const resetSettings = () => {
    updateSettings(defaultSettings)
  }

  const increaseFontSize = () => {
    if (settings.fontSize < 150) {
      updateSettings({ ...settings, fontSize: settings.fontSize + 10 })
    }
  }

  const decreaseFontSize = () => {
    if (settings.fontSize > 80) {
      updateSettings({ ...settings, fontSize: settings.fontSize - 10 })
    }
  }

  const toggleSetting = (key: keyof AccessibilitySettings) => {
    if (key === "fontSize") return
    updateSettings({ ...settings, [key]: !settings[key] })
  }

  const menuItems = [
    {
      icon: ZoomIn,
      label: "הגדל טקסט",
      action: increaseFontSize,
      active: settings.fontSize > 100,
      value: `${settings.fontSize}%`,
    },
    {
      icon: ZoomOut,
      label: "הקטן טקסט",
      action: decreaseFontSize,
      active: settings.fontSize < 100,
    },
    {
      icon: Contrast,
      label: "ניגודיות גבוהה",
      action: () => toggleSetting("highContrast"),
      active: settings.highContrast,
    },
    {
      icon: Eye,
      label: "גווני אפור",
      action: () => toggleSetting("grayscale"),
      active: settings.grayscale,
    },
    {
      icon: Link2,
      label: "הדגשת קישורים",
      action: () => toggleSetting("highlightLinks"),
      active: settings.highlightLinks,
    },
    {
      icon: MousePointer2,
      label: "סמן גדול",
      action: () => toggleSetting("bigCursor"),
      active: settings.bigCursor,
    },
    {
      icon: Pause,
      label: "עצירת אנימציות",
      action: () => toggleSetting("pauseAnimations"),
      active: settings.pauseAnimations,
    },
    {
      icon: Glasses,
      label: "מדריך קריאה",
      action: () => toggleSetting("readingGuide"),
      active: settings.readingGuide,
    },
    {
      icon: Type,
      label: "גופן לדיסלקציה",
      action: () => toggleSetting("dyslexiaFont"),
      active: settings.dyslexiaFont,
    },
    {
      icon: Focus,
      label: "הדגשת פוקוס",
      action: () => toggleSetting("focusHighlight"),
      active: settings.focusHighlight,
    },
  ]

  const hasActiveSettings = Object.entries(settings).some(([key, value]) => {
    if (key === "fontSize") return value !== 100
    return value === true
  })

  return (
    <div className="accessibility-widget-protected">
      {/* Reading Guide Overlay */}
      {settings.readingGuide && (
        <div
          className="fixed inset-0 pointer-events-none z-[9998]"
          style={{
            background: `linear-gradient(
              to bottom,
              rgba(0, 0, 0, 0.3) 0%,
              rgba(0, 0, 0, 0.3) ${mouseY - 30}px,
              transparent ${mouseY - 30}px,
              transparent ${mouseY + 30}px,
              rgba(0, 0, 0, 0.3) ${mouseY + 30}px,
              rgba(0, 0, 0, 0.3) 100%
            )`,
          }}
        />
      )}

      {/* Accessibility Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 left-4 z-[9999] w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="תפריט נגישות"
        aria-expanded={isOpen}
        aria-controls="accessibility-menu"
      >
        <Accessibility className="w-7 h-7" />
        {hasActiveSettings && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
        )}
      </motion.button>

      {/* Accessibility Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[9998]"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              id="accessibility-menu"
              role="dialog"
              aria-label="הגדרות נגישות"
              initial={{ opacity: 0, x: -100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-24 left-4 z-[9999] w-80 max-h-[70vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Accessibility className="w-6 h-6" />
                  <h2 className="text-lg font-semibold">הגדרות נגישות</h2>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                  aria-label="סגור תפריט נגישות"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Menu Items */}
              <div className="p-3 overflow-y-auto max-h-[calc(70vh-120px)]">
                <div className="grid grid-cols-2 gap-2">
                  {menuItems.map((item, index) => (
                    <motion.button
                      key={item.label}
                      onClick={item.action}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 text-center ${
                        item.active
                          ? "bg-blue-100 text-blue-700 border-2 border-blue-500"
                          : "bg-gray-50 text-gray-700 border-2 border-transparent hover:bg-gray-100"
                      }`}
                      aria-pressed={item.active}
                    >
                      <item.icon className="w-6 h-6" />
                      <span className="text-xs font-medium leading-tight">{item.label}</span>
                      {item.value && (
                        <span className="text-xs font-bold text-blue-600">{item.value}</span>
                      )}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Footer with Reset */}
              <div className="p-3 border-t border-gray-100">
                <button
                  onClick={resetSettings}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors font-medium text-sm"
                  aria-label="איפוס כל הגדרות הנגישות"
                >
                  <RotateCcw className="w-4 h-4" />
                  איפוס הגדרות
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

