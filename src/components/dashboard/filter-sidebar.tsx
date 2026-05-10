"use client"

import { useCallback } from "react"
import { motion } from "framer-motion"
import { RotateCcw, Calendar, AlertTriangle, Tags, GitBranch, SlidersHorizontal } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export interface FilterState {
  years: string[]
  severities: string[]
  categories: string[]
  stages: string[]
}

const severityOptions = ["一般", "严重", "特别严重", "领导批示"]
const categoryOptions = ["师德师风", "师生聚集", "网络安全", "意识形态", "群死群伤", "校园安全"]
const stageOptions = ["待办", "正在办", "已办"]
const yearOptions = ["2024", "2025", "2026"]

interface FilterSidebarProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  totalEvents: number
  filteredCount: number
}

// Semantic colors for selected buttons matching stats card colors
const selectColors: Record<string, string> = {
  // years
  "2024": "#2b4a77", "2025": "#2b4a77", "2026": "#2b4a77",
  // severities
  "一般": "#3b82f6",
  "严重": "#eab308",
  "特别严重": "#dc2626",
  "领导批示": "#dc2626",
  // stages
  "待办": "#d97706",
  "正在办": "#2b4a77",
  "已办": "#059669",
  // categories — default, overridden per group
}

function FilterGroup({
  icon: Icon,
  label,
  options,
  selected,
  onChange,
  colorMap,
}: {
  icon: React.ElementType
  label: string
  options: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  colorMap?: Record<string, string>
}) {
  const toggle = useCallback(
    (value: string) => {
      onChange(
        selected.includes(value)
          ? selected.filter((s) => s !== value)
          : [...selected, value]
      )
    },
    [selected, onChange]
  )

  return (
    <div
      className="space-y-3"
      style={{
        backgroundColor: "var(--bg-card)",
        borderRadius: "var(--card-radius)",
        padding: 16,
        boxShadow: "var(--card-shadow)",
      }}
    >
      {/* Group header — matches stats card icon+title style */}
      <div className="flex items-center gap-2">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: "color-mix(in srgb, var(--semantic-blue) 10%, transparent)" }}
        >
          <Icon className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
        </div>
        <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
          {label}
        </span>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isSelected = selected.includes(opt)
          const bgColor = isSelected
            ? colorMap?.[opt] || selectColors[opt] || "var(--semantic-blue)"
            : "var(--bg-tertiary)"
          return (
            <motion.button
              key={opt}
              onClick={() => toggle(opt)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              layout
              style={{
                padding: "6px 14px",
                fontSize: 13,
                fontWeight: isSelected ? 500 : 400,
                borderRadius: 8,
                border: "none",
                backgroundColor: bgColor,
                color: isSelected ? "#ffffff" : "var(--text-secondary)",
                transition: "background-color 0.15s, color 0.15s, transform 0.15s",
                cursor: "pointer",
                lineHeight: 1.4,
              }}
              onMouseEnter={(e) => {
                if (!isSelected) e.currentTarget.style.backgroundColor = "var(--bg-subtle-active)"
              }}
              onMouseLeave={(e) => {
                if (!isSelected) e.currentTarget.style.backgroundColor = "var(--bg-tertiary)"
              }}
            >
              {opt}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export function FilterSidebar({
  filters,
  onFilterChange,
  totalEvents,
  filteredCount,
}: FilterSidebarProps) {
  const hasActiveFilters =
    filters.years.length > 0 ||
    filters.severities.length > 0 ||
    filters.categories.length > 0 ||
    filters.stages.length > 0

  const resetFilters = () => {
    onFilterChange({ years: [], severities: [], categories: [], stages: [] })
  }

  return (
    <div
      className="flex flex-col shrink-0 overflow-hidden"
      style={{
        width: 240,
        backgroundColor: "var(--bg-primary)",
        borderRight: "1px solid var(--border-primary)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4"
        style={{ paddingTop: 16, paddingBottom: 12, borderBottom: "1px solid var(--border-primary)" }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "color-mix(in srgb, var(--semantic-blue) 10%, transparent)" }}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
          </div>
          <span style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>
            筛选条件
          </span>
        </div>
        {hasActiveFilters && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={resetFilters}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontSize: 12,
              color: "var(--text-tertiary)",
              padding: "4px 10px",
              borderRadius: 6,
              cursor: "pointer",
              border: "none",
              backgroundColor: "transparent",
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--semantic-blue)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
          >
            <div className="flex items-center gap-1">
              <RotateCcw className="w-3 h-3" />
              重置
            </div>
          </motion.button>
        )}
      </div>

      {/* Filter groups as cards with shadow */}
      <div className="flex-1 overflow-y-auto" style={{ padding: "12px 12px" }}>
        <div className="space-y-3">
          <FilterGroup
            icon={Calendar}
            label="事发年份"
            options={yearOptions}
            selected={filters.years}
            onChange={(s) => onFilterChange({ ...filters, years: s })}
          />
          <FilterGroup
            icon={AlertTriangle}
            label="严重程度"
            options={severityOptions}
            selected={filters.severities}
            onChange={(s) => onFilterChange({ ...filters, severities: s })}
          />
          <FilterGroup
            icon={Tags}
            label="事件分类"
            options={categoryOptions}
            selected={filters.categories}
            onChange={(s) => onFilterChange({ ...filters, categories: s })}
          />
          <FilterGroup
            icon={GitBranch}
            label="处置阶段"
            options={stageOptions}
            selected={filters.stages}
            onChange={(s) => onFilterChange({ ...filters, stages: s })}
          />
        </div>
      </div>

      {/* Result count */}
      <div
        className="px-4"
        style={{ paddingTop: 12, paddingBottom: 16, borderTop: "1px solid var(--border-primary)" }}
      >
        <div className="flex items-center justify-between">
          <span style={{ fontSize: 12, color: "var(--text-tertiary)" }}>筛选结果</span>
          <Badge
            variant="secondary"
            style={{
              fontSize: 12,
              fontWeight: 500,
              padding: "2px 10px",
              borderRadius: 6,
              backgroundColor: hasActiveFilters ? "var(--semantic-blue)" : "var(--bg-badge)",
              color: hasActiveFilters ? "#ffffff" : "var(--text-tertiary)",
              border: "none",
            }}
          >
            {filteredCount} / {totalEvents}
          </Badge>
        </div>
      </div>
    </div>
  )
}
