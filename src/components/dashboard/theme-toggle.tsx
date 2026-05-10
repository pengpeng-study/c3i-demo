"use client"

import { useTheme, type AccentColor } from "@/lib/theme-provider"
import { Sun, Moon, Palette } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useRef, useEffect } from "react"

const accentOptions: { name: AccentColor; label: string; color: string }[] = [
  { name: "violet", label: "紫", color: "#7c3aed" },
  { name: "blue", label: "蓝", color: "#2563eb" },
  { name: "emerald", label: "绿", color: "#059669" },
  { name: "amber", label: "金", color: "#d97706" },
  { name: "rose", label: "玫", color: "#e11d48" },
]

export function ThemeToggle() {
  const { mode, accent, toggleMode, setAccent } = useTheme()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false)
    }
    setTimeout(() => document.addEventListener("mousedown", handler), 0)
    return () => document.removeEventListener("mousedown", handler)
  }, [open])

  return (
    <div className="relative flex items-center gap-1" style={{ zIndex: 9999 }}>
      <button
        onClick={toggleMode}
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          backgroundColor: "var(--bg-subtle)",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background-color 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-subtle-active)")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-subtle)")}
        title={mode === "warm" ? "切换深色模式" : "切换浅色模式"}
      >
        {mode === "warm" ? (
          <Moon className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
        ) : (
          <Sun className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
        )}
      </button>

      <div ref={menuRef} className="relative">
        <button
          onClick={() => setOpen(!open)}
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            backgroundColor: "var(--bg-subtle)",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-subtle-active)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-subtle)")}
          title="更换强调色"
        >
          <Palette className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              transition={{ duration: 0.12 }}
              className="absolute right-0 top-full mt-1.5 rounded-lg p-2 flex gap-1.5 shadow-lg"
              style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-primary)",
                zIndex: 99999,
              }}
            >
              {accentOptions.map((opt) => (
                <button
                  key={opt.name}
                  onClick={() => {
                    setAccent(opt.name)
                    setOpen(false)
                  }}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 6,
                    backgroundColor: opt.color,
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.15s",
                    boxShadow:
                      accent === opt.name
                        ? `0 0 0 2px var(--bg-card), 0 0 0 4px ${opt.color}`
                        : "none",
                    opacity: accent === opt.name ? 1 : 0.5,
                    transform: accent === opt.name ? "scale(1.15)" : "scale(1)",
                  }}
                  title={opt.label}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
