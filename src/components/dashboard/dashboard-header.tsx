"use client"

import { useEffect, useState } from "react"
import { Shield, Clock, RefreshCw } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

export function DashboardHeader() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header
      className="flex items-center justify-between shrink-0"
      style={{
        height: 64,
        padding: "0 24px",
        backgroundColor: "var(--bg-header)",
        borderBottom: "1px solid var(--border-primary)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex items-center justify-center"
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            backgroundColor: "var(--semantic-blue)",
          }}
        >
          <Shield className="w-5 h-5" style={{ color: "#ffffff" }} />
        </div>
        <div>
          <h1
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "var(--text-primary)",
              letterSpacing: "-0.01em",
            }}
          >
            教育安全事件处置平台
          </h1>
          <p style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 1 }}>
            · 一屏总览
          </p>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2" style={{ color: "var(--text-tertiary)" }}>
          <RefreshCw className="w-3.5 h-3.5" />
          <span style={{ fontSize: 12, color: "var(--text-tertiary)" }}>
            数据更新: {time.toLocaleDateString("zh-CN")}
          </span>
        </div>
        <div
          className="flex items-center gap-2 px-3 py-1.5"
          style={{
            backgroundColor: "var(--bg-subtle)",
            borderRadius: 8,
          }}
        >
          <Clock className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
          <span
            className="tabular-nums"
            style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}
          >
            {time.toLocaleTimeString("zh-CN", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </span>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}
