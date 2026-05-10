"use client"

import { createContext, useContext, useEffect, useState, useCallback } from "react"

export type ThemeMode = "warm" | "dark"
export type AccentColor = "violet" | "blue" | "emerald" | "amber" | "rose"

interface ThemeContextValue {
  mode: ThemeMode
  accent: AccentColor
  toggleMode: () => void
  setAccent: (color: AccentColor) => void
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: "warm",
  accent: "blue",
  toggleMode: () => {},
  setAccent: () => {},
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("warm")
  const [accent, setAccent] = useState<AccentColor>("blue")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedMode = localStorage.getItem("theme-mode") as ThemeMode | null
    const savedAccent = localStorage.getItem("theme-accent") as AccentColor | null
    if (savedMode) setMode(savedMode)
    if (savedAccent) setAccent(savedAccent)
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    document.documentElement.setAttribute("data-theme", mode)
    document.documentElement.setAttribute("data-accent", accent)
    localStorage.setItem("theme-mode", mode)
    localStorage.setItem("theme-accent", accent)
  }, [mode, accent, mounted])

  const toggleMode = useCallback(() => {
    setMode((m) => (m === "warm" ? "dark" : "warm"))
  }, [])

  return (
    <ThemeContext.Provider value={{ mode, accent, toggleMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
