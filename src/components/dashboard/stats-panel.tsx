"use client"

import { useMemo } from "react"
import { motion } from "framer-motion"
import type { EducationEvent } from "@/data/events"
import { BarChart3, AlertTriangle, Activity, CheckCircle2, Clock, Layers } from "lucide-react"

interface StatsPanelProps {
  events: EducationEvent[]
}

const severityColors: Record<string, string> = {
  "一般": "var(--semantic-light-blue)",
  "严重": "var(--semantic-gold)",
  "特别严重": "var(--semantic-red)",
  "领导批示": "var(--semantic-red)",
}

const stageColors: Record<string, string> = {
  "待办": "var(--semantic-orange)",
  "正在办": "var(--semantic-blue)",
  "已办": "var(--semantic-green)",
}

/* Colored stat cards — LegalDesk style */
type StatCardStyle = "blue" | "red" | "orange" | "green"

const statCardStyles: Record<StatCardStyle, { bg: string; iconBg: string }> = {
  blue: { bg: "var(--semantic-blue)", iconBg: "rgba(255,255,255,0.15)" },
  red: { bg: "var(--semantic-red)", iconBg: "rgba(255,255,255,0.15)" },
  orange: { bg: "var(--semantic-orange)", iconBg: "rgba(255,255,255,0.15)" },
  green: { bg: "var(--semantic-green)", iconBg: "rgba(255,255,255,0.15)" },
}

function StatCard({
  icon: Icon,
  label,
  value,
  variant = "blue",
  delay = 0,
}: {
  icon: React.ElementType
  label: string
  value: number | string
  variant?: StatCardStyle
  delay?: number
}) {
  const s = statCardStyles[variant]
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay }}
      whileHover={{ y: -2 }}
      style={{
        backgroundColor: s.bg,
        borderRadius: "var(--card-radius)",
        padding: "16px 20px",
        boxShadow: "var(--card-shadow)",
        cursor: "default",
        transition: "box-shadow 0.2s, transform 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "var(--card-shadow-hover)")}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "var(--card-shadow)")}
    >
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: s.iconBg }}
        >
          <Icon className="w-3.5 h-3.5" style={{ color: "#ffffff" }} />
        </div>
        <span style={{ fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.8)" }}>{label}</span>
      </div>
      <motion.div
        style={{ fontSize: 28, fontWeight: 700, color: "#ffffff", lineHeight: 1.1 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: delay + 0.15 }}
      >
        {value}
      </motion.div>
    </motion.div>
  )
}

function MiniBar({
  data,
  colorMap,
}: {
  data: Record<string, number>
  colorMap: Record<string, string>
}) {
  const maxVal = Math.max(...Object.values(data), 1)
  return (
    <div className="space-y-2">
      {Object.entries(data).map(([key, val], i) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, delay: i * 0.04 }}
          className="space-y-1"
        >
          <div className="flex justify-between" style={{ fontSize: 12 }}>
            <span style={{ color: "var(--text-tertiary)" }}>{key}</span>
            <span className="tabular-nums" style={{ color: "var(--text-secondary)", fontWeight: 500 }}>
              {val}
            </span>
          </div>
          <div
            className="h-1.5 rounded-full overflow-hidden"
            style={{ backgroundColor: "var(--bg-tertiary)" }}
          >
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(val / maxVal) * 100}%` }}
              transition={{ duration: 0.5, delay: i * 0.04 + 0.15, ease: "easeOut" }}
              style={{ backgroundColor: colorMap[key] || "var(--semantic-blue)" }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export function StatsPanel({ events }: StatsPanelProps) {
  const stats = useMemo(() => {
    const severity: Record<string, number> = {}
    const stage: Record<string, number> = {}
    const category: Record<string, number> = {}
    events.forEach((e) => {
      severity[e.severity] = (severity[e.severity] || 0) + 1
      stage[e.stage] = (stage[e.stage] || 0) + 1
      category[e.category] = (category[e.category] || 0) + 1
    })
    return { severity, stage, category, total: events.length }
  }, [events])

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="flex flex-col shrink-0 overflow-y-auto"
      style={{
        width: 280,
        backgroundColor: "var(--bg-primary)",
        borderLeft: "1px solid var(--border-primary)",
      }}
    >
      {/* Panel header */}
      <div
        className="flex items-center justify-between px-4"
        style={{ paddingTop: 16, paddingBottom: 12, borderBottom: "1px solid var(--border-primary)" }}
      >
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4" style={{ color: "var(--semantic-blue)" }} />
          <span style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>
            数据统计
          </span>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4">
        {/* Colored stat cards */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard icon={Activity} label="事件总数" value={stats.total} variant="blue" delay={0} />
          <StatCard icon={AlertTriangle} label="领导批示" value={stats.severity["领导批示"] || 0} variant="red" delay={0.04} />
          <StatCard icon={Clock} label="待办" value={stats.stage["待办"] || 0} variant="orange" delay={0.08} />
          <StatCard icon={CheckCircle2} label="已办" value={stats.stage["已办"] || 0} variant="green" delay={0.12} />
        </div>

        {/* Severity distribution card */}
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            borderRadius: "var(--card-radius)",
            padding: 20,
            boxShadow: "var(--card-shadow)",
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "color-mix(in srgb, var(--semantic-blue) 10%, transparent)" }}
            >
              <Layers className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>严重程度</span>
          </div>
          <MiniBar data={stats.severity} colorMap={severityColors} />
        </div>

        {/* Stage distribution card */}
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            borderRadius: "var(--card-radius)",
            padding: 20,
            boxShadow: "var(--card-shadow)",
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "color-mix(in srgb, var(--semantic-blue) 10%, transparent)" }}
            >
              <Activity className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>处置阶段</span>
          </div>
          <MiniBar data={stats.stage} colorMap={stageColors} />
        </div>

        {/* Category list card */}
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            borderRadius: "var(--card-radius)",
            padding: 20,
            boxShadow: "var(--card-shadow)",
          }}
        >
          <div className="flex items-center gap-2 mb-4">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "color-mix(in srgb, var(--semantic-blue) 10%, transparent)" }}
            >
              <Layers className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>事件分类</span>
          </div>
          <div className="space-y-2">
            {Object.entries(stats.category).map(([key, val], i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15, delay: i * 0.02 + 0.3 }}
                className="flex justify-between"
                style={{ fontSize: 13, padding: "4px 0" }}
              >
                <span style={{ color: "var(--text-tertiary)" }}>{key}</span>
                <span className="tabular-nums" style={{ color: "var(--text-secondary)", fontWeight: 500 }}>
                  {val}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
