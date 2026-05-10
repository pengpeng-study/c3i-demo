"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { FilterSidebar, type FilterState } from "@/components/dashboard/filter-sidebar"
import { ChinaMap } from "@/components/dashboard/china-map"
import { StatsPanel } from "@/components/dashboard/stats-panel"
import { events } from "@/data/events"

const defaultFilters: FilterState = {
  years: [],
  severities: [],
  categories: [],
  stages: [],
}

export default function Home() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      if (filters.years.length > 0) {
        if (!filters.years.includes(event.date.slice(0, 4))) return false
      }
      if (filters.severities.length > 0 && !filters.severities.includes(event.severity)) return false
      if (filters.categories.length > 0 && !filters.categories.includes(event.category)) return false
      if (filters.stages.length > 0 && !filters.stages.includes(event.stage)) return false
      return true
    })
  }, [filters])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col h-screen w-screen overflow-hidden"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      <DashboardHeader />
      <div className="flex flex-1 overflow-hidden">
        <FilterSidebar
          filters={filters}
          onFilterChange={setFilters}
          totalEvents={events.length}
          filteredCount={filteredEvents.length}
        />
        <ChinaMap events={filteredEvents} />
        <StatsPanel events={filteredEvents} />
      </div>
    </motion.div>
  )
}
