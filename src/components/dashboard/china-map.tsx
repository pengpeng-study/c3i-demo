"use client"

import { useEffect, useState, useCallback, useMemo, useRef } from "react"
import dynamic from "next/dynamic"
import type { EChartsOption } from "echarts"
import * as echarts from "echarts"
import { ArrowLeft, Map, ZoomIn, ZoomOut } from "lucide-react"
import type { EducationEvent } from "@/data/events"
import { provinceAdcodes } from "@/data/events"
import { useTheme } from "@/lib/theme-provider"

const ReactECharts = dynamic(() => import("echarts-for-react"), { ssr: false })

interface ChinaMapProps {
  events: EducationEvent[]
}

type DrillLevel = "country" | "province" | "city"

const severityColors: Record<string, string> = {
  "一般": "#3b82f6",
  "严重": "#eab308",
  "特别严重": "#dc2626",
  "领导批示": "#dc2626",
}

const severitySizes: Record<string, number> = {
  "一般": 8,
  "严重": 10,
  "特别严重": 12,
  "领导批示": 14,
}

const severityOrder = ["领导批示", "特别严重", "严重", "一般"]
const severityLabels: Record<string, string> = {
  "一般": "一般", "严重": "严重", "特别严重": "特别严重", "领导批示": "领导批示",
}

const GEO_BASE_URL = "https://geo.datav.aliyun.com/areas_v3/bound"

// Warm theme fill colors (concrete values — CSS vars don't work inside ECharts)
const fillColorsWarm = ["#f5f0e6", "#e8f4f8", "#f0f7e8", "#f8f0e8"]
const fillColorsDark = ["rgba(255,255,255,0.03)", "rgba(255,255,255,0.05)", "rgba(255,255,255,0.04)", "rgba(255,255,255,0.06)"]

function cssVar(name: string): string {
  if (typeof window === "undefined") return ""
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function getGeoBounds(geoJson: any): { center: [number, number] } {
  let minLng = 180, maxLng = -180, minLat = 90, maxLat = -90
  const features = geoJson?.features || []
  for (const f of features) {
    const processRing = (ring: number[][]) => {
      for (const p of ring) {
        if (p[0] < minLng) minLng = p[0]
        if (p[0] > maxLng) maxLng = p[0]
        if (p[1] < minLat) minLat = p[1]
        if (p[1] > maxLat) maxLat = p[1]
      }
    }
    const processCoords = (c: any) => {
      if (typeof c[0] === "number" && typeof c[1] === "number") { processRing([c]); return }
      if (Array.isArray(c)) { for (const child of c) processCoords(child) }
    }
    processCoords(f.geometry?.coordinates || [])
  }
  return { center: [(minLng + maxLng) / 2, (minLat + maxLat) / 2] as [number, number] }
}

export function ChinaMap({ events }: ChinaMapProps) {
  const { mode } = useTheme()
  const geoJsonRef = useRef<any>(null)
  const [drillLevel, setDrillLevel] = useState<DrillLevel>("country")
  const [drillRegion, setDrillRegion] = useState<string>("")
  const [drillHistory, setDrillHistory] = useState<Array<{ level: DrillLevel; region: string; adcode: number }>>([])
  const [currentAdcode, setCurrentAdcode] = useState<number>(100000)
  const [geoJson, setGeoJson] = useState<any>(null)
  const [mapReady, setMapReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [zoom, setZoom] = useState(2.0)
  const [center, setCenter] = useState<[number, number]>([104, 35])
  const [detailEvent, setDetailEvent] = useState<EducationEvent | null>(null)
  const [mapKey, setMapKey] = useState(0)

  const loadGeoJson = useCallback(async (adcode: number) => {
    setLoading(true)
    setError(false)
    setMapReady(false)
    try {
      const url = `${GEO_BASE_URL}/${adcode}_full.json`
      const res = await fetch(url)
      if (!res.ok) throw new Error("Failed to load")
      const data = await res.json()
      try { echarts.registerMap("china_map", data as any) } catch { /* ok */ }
      const { center: geoCenter } = getGeoBounds(data)
      setCenter(geoCenter)
      setGeoJson(data)
      geoJsonRef.current = data
      setMapReady(true)
      setMapKey((k) => k + 1)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadGeoJson(100000) }, [loadGeoJson])

  const drillDown = useCallback(
    (name: string, adcode: number, level: DrillLevel) => {
      setDrillHistory((prev) => [...prev, { level: drillLevel, region: drillRegion, adcode: currentAdcode }])
      setDrillRegion(name); setDrillLevel(level); setCurrentAdcode(adcode); setDetailEvent(null)
      setZoom(level === "country" ? 2.0 : level === "province" ? 5 : 10)
      loadGeoJson(adcode)
    },
    [drillLevel, drillRegion, currentAdcode, loadGeoJson]
  )

  const goBack = useCallback(() => {
    if (drillHistory.length === 0) return
    const prev = drillHistory[drillHistory.length - 1]
    setDrillHistory((h) => h.slice(0, -1))
    setDrillLevel(prev.level); setDrillRegion(prev.region); setCurrentAdcode(prev.adcode); setDetailEvent(null)
    setZoom(prev.level === "country" ? 2.0 : prev.level === "province" ? 5 : 10)
    loadGeoJson(prev.adcode)
  }, [drillHistory, loadGeoJson])

  const goCountry = useCallback(() => {
    setDrillHistory([]); setDrillLevel("country"); setDrillRegion(""); setCurrentAdcode(100000)
    setZoom(2.0); setDetailEvent(null); loadGeoJson(100000)
  }, [loadGeoJson])

  const handleZoomIn = () => setZoom((z) => Math.min(z * 1.4, 50))
  const handleZoomOut = () => setZoom((z) => Math.max(z / 1.4, 0.5))

  // Filter events by current drill level/region
  const drillFilteredEvents = useMemo(() => {
    if (drillLevel === "country") return events
    if (drillLevel === "province") return events.filter((e) => e.province === drillRegion)
    // city level
    return events.filter((e) => e.city === drillRegion)
  }, [events, drillLevel, drillRegion])

  const markerData = useMemo(
    () =>
      severityOrder.map((severity) => ({
        name: severity,
        data: drillFilteredEvents.filter((e) => e.severity === severity).map((e) => ({
          name: e.id, value: [e.coordinates[0], e.coordinates[1]], event: e,
        })),
      })),
    [drillFilteredEvents]
  )

  const onChartClick = useCallback(
    (params: any) => {
      if (params.componentType === "series" && params.data?.event) {
        setDetailEvent(params.data.event as EducationEvent); return
      }
      if (params.componentType === "geo" && params.name) {
        setDetailEvent(null)
        if (drillLevel === "country") {
          const adcode = provinceAdcodes[params.name]
          if (adcode) drillDown(params.name, adcode, "province")
        } else if (drillLevel === "province" && geoJsonRef.current) {
          const feature = geoJsonRef.current.features?.find((f: any) => f.properties?.name === params.name)
          const adcode = feature?.properties?.adcode
          if (adcode) drillDown(params.name, adcode, "city")
        }
      }
    },
    [drillLevel, drillDown]
  )

  const regionEventCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    const features = geoJsonRef.current?.features || []
    for (const f of features) {
      const name = f.properties?.name
      if (!name) continue
      if (drillLevel === "country") counts[name] = drillFilteredEvents.filter((e) => e.province === name).length
      else if (drillLevel === "province") counts[name] = drillFilteredEvents.filter((e) => e.city === name).length
      else counts[name] = drillFilteredEvents.filter((e) => e.district === name).length
    }
    return counts
  }, [drillFilteredEvents, drillLevel])

  const chartOption = useMemo((): EChartsOption => {
    const isWarm = mode === "warm"

    // Warm theme: concrete hex values; Dark theme: resolved from CSS
    const mapBorder = isWarm ? "#d1d5db" : (cssVar("--map-border") || "rgba(255,255,255,0.08)")
    const labelColor = isWarm ? "#718096" : (cssVar("--map-label") || "#a1a1aa")
    const labelEmph = isWarm ? "#2d3748" : (cssVar("--map-label-emphasis") || "#e4e4e7")
    const tooltipBg = isWarm ? "#ffffff" : "rgba(24,24,27,0.95)"
    const tooltipColor = isWarm ? "#2d3748" : "#e4e4e7"
    // Emphasis colors — must be concrete values, not CSS vars
    const emphArea = isWarm ? "rgba(43,74,119,0.08)" : "rgba(139,92,246,0.08)"
    const emphBorder = isWarm ? "rgba(43,74,119,0.25)" : "rgba(139,92,246,0.3)"

    const features = geoJsonRef.current?.features || []
    const fills = isWarm ? fillColorsWarm : fillColorsDark
    const regions: any[] = features.map((f: any, i: number) => ({
      name: f.properties?.name || "",
      itemStyle: { areaColor: fills[i % fills.length] },
    }))

    const series = markerData.map(({ name, data }) => ({
      type: "effectScatter" as const,
      coordinateSystem: "geo" as const,
      geoIndex: 0,
      data,
      symbolSize: severitySizes[name] || 8,
      showEffectOn: "render" as const,
      rippleEffect: { brushType: "stroke" as const, scale: name === "领导批示" ? 4 : name === "特别严重" ? 3 : 2, period: 4 },
      itemStyle: { color: severityColors[name], shadowBlur: 10, shadowColor: severityColors[name] + "60" },
      label: { show: false },
      emphasis: { itemStyle: { shadowBlur: 20, shadowColor: severityColors[name] + "90" } },
      z: name === "领导批示" ? 10 : name === "特别严重" ? 8 : 5,
    }))

    return {
      backgroundColor: "transparent",
      geo: {
        map: "china_map",
        roam: true,
        selectedMode: false,
        label: { show: true, color: labelColor, fontSize: drillLevel === "country" ? 10 : 9 },
        itemStyle: { areaColor: fills[0], borderColor: mapBorder, borderWidth: 1 },
        regions,
        emphasis: {
          itemStyle: { areaColor: emphArea, borderColor: emphBorder, borderWidth: 1.5 },
          label: { color: labelEmph, fontSize: 11 },
        },
        center,
        zoom,
      },
      tooltip: {
        show: true,
        trigger: "item",
        formatter: (p: any) => {
          if (p.componentType === "series") {
            const e = p.data?.event
            if (!e) return ""
            return [
              `<div style="font-size:12px;color:${tooltipColor};max-width:220px;">`,
              `<div style="font-weight:600;margin-bottom:4px;color:${tooltipColor};">${e.id}</div>`,
              `<div style="display:grid;grid-template-columns:auto 1fr;gap:2px 8px;font-size:11px;">`,
              `<span style="color:#718096;">时间</span><span style="color:${tooltipColor};">${e.date}</span>`,
              `<span style="color:#718096;">地点</span><span style="color:${tooltipColor};">${e.province} ${e.city} ${e.district}</span>`,
              `<span style="color:${severityColors[e.severity]};">${e.severity}</span>`,
              `<span style="color:#718096;">分类</span><span style="color:${tooltipColor};">${e.category}</span>`,
              `<span style="color:#718096;">处置</span><span style="color:${tooltipColor};">${e.stage}</span>`,
              `</div></div>`,
            ].join("")
          }
          const count = regionEventCounts[p.name]
          if (count !== undefined && count > 0) {
            return `<div style="font-size:12px;color:${tooltipColor};padding:2px 0;">${p.name}<br/><span style="color:${tooltipColor};">${count} 条事件</span></div>`
          }
          return p.name || ""
        },
        backgroundColor: tooltipBg,
        borderColor: isWarm ? "#e2e8f0" : "rgba(255,255,255,0.08)",
        borderWidth: 1,
        textStyle: { color: tooltipColor, fontSize: 11 },
        extraCssText: `border-radius:8px;padding:8px 10px;box-shadow:0 1px 3px rgba(0,0,0,0.1);`,
      },
      series,
    }
  }, [markerData, drillLevel, center, zoom, mode, regionEventCounts])

  const levelLabel = drillLevel === "country" ? "全国" : drillRegion

  return (
    <div className="relative flex flex-col flex-1 overflow-hidden">
      {/* Map header */}
      <div
        className="flex items-center justify-between shrink-0"
        style={{
          height: 44,
          padding: "0 16px",
          borderBottom: "1px solid var(--border-primary)",
          backgroundColor: "var(--bg-secondary)",
        }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: "color-mix(in srgb, var(--semantic-blue) 10%, transparent)" }}
          >
            <Map className="w-3.5 h-3.5" style={{ color: "var(--semantic-blue)" }} />
          </div>
          <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{levelLabel}</span>
          {drillLevel !== "country" && (
            <>
              <button
                onClick={goBack}
                style={{
                  fontSize: 12, color: "var(--text-tertiary)", cursor: "pointer",
                  border: "none", background: "transparent", padding: "4px 8px", borderRadius: 6,
                  display: "flex", alignItems: "center", gap: 4,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--semantic-blue)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-tertiary)")}
              >
                <ArrowLeft className="w-3 h-3" /> 返回
              </button>
              <button
                onClick={goCountry}
                style={{
                  fontSize: 12, color: "var(--text-muted)", cursor: "pointer",
                  border: "none", background: "transparent", padding: "4px 8px", borderRadius: 6,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--semantic-blue)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                全国
              </button>
            </>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleZoomIn}
            style={{
              width: 28, height: 28, borderRadius: 6, border: "none", cursor: "pointer",
              backgroundColor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-subtle-active)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-subtle)")}
          >
            <ZoomIn className="w-3.5 h-3.5" style={{ color: "var(--text-tertiary)" }} />
          </button>
          <button
            onClick={handleZoomOut}
            style={{
              width: 28, height: 28, borderRadius: 6, border: "none", cursor: "pointer",
              backgroundColor: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-subtle-active)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--bg-subtle)")}
          >
            <ZoomOut className="w-3.5 h-3.5" style={{ color: "var(--text-tertiary)" }} />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div
        className="absolute bottom-4 right-4 z-10 rounded-lg p-3 space-y-1.5"
        style={{
          backgroundColor: "rgba(255,255,255,0.9)",
          border: "1px solid var(--border-primary)",
          boxShadow: "var(--card-shadow)",
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-tertiary)", marginBottom: 6 }}>
          严重程度
        </div>
        {severityOrder.map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: severityColors[s] }} />
            <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>{severityLabels[s]}</span>
          </div>
        ))}
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center z-10" style={{ backgroundColor: "var(--bg-overlay)" }}>
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 rounded-full animate-spin" style={{ border: "2px solid var(--border-primary)", borderTopColor: "var(--semantic-blue)" }} />
              <span style={{ fontSize: 12, color: "var(--text-tertiary)" }}>加载地图数据...</span>
            </div>
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex items-center justify-center z-10" style={{ backgroundColor: "var(--bg-overlay)" }}>
            <div className="text-center space-y-3">
              <p style={{ fontSize: 14, color: "var(--text-tertiary)" }}>地图数据加载失败</p>
              <button
                onClick={() => loadGeoJson(currentAdcode)}
                style={{
                  fontSize: 12, color: "#ffffff", padding: "6px 16px", borderRadius: 8,
                  backgroundColor: "var(--semantic-blue)", border: "none", cursor: "pointer",
                }}
              >
                重试加载
              </button>
            </div>
          </div>
        )}
        {mapReady && geoJson && !loading && (
          <ReactECharts
            key={mapKey}
            option={chartOption}
            style={{ height: "100%", width: "100%" }}
            onEvents={{ click: onChartClick }}
            notMerge
            lazyUpdate
          />
        )}

        {detailEvent && (
          <div
            className="absolute bottom-4 left-4 right-4 z-20 rounded-xl p-4 shadow-lg max-w-sm"
            style={{ backgroundColor: "#ffffff", border: "1px solid var(--border-primary)" }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: severityColors[detailEvent.severity] }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{detailEvent.id}</span>
              </div>
              <button onClick={() => setDetailEvent(null)} style={{ color: "var(--text-muted)", cursor: "pointer", border: "none", background: "none", fontSize: 16, lineHeight: 1 }}>✕</button>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5" style={{ fontSize: 13 }}>
              <span style={{ color: "var(--text-tertiary)" }}>事发时间</span>
              <span style={{ color: "var(--text-secondary)" }}>{detailEvent.date}</span>
              <span style={{ color: "var(--text-tertiary)" }}>事发地点</span>
              <span style={{ color: "var(--text-secondary)" }}>{detailEvent.province} {detailEvent.city} {detailEvent.district}</span>
              <span style={{ color: "var(--text-tertiary)" }}>严重程度</span>
              <span style={{ color: severityColors[detailEvent.severity], fontWeight: 500 }}>{detailEvent.severity}</span>
              <span style={{ color: "var(--text-tertiary)" }}>事件分类</span>
              <span style={{ color: "var(--text-secondary)" }}>{detailEvent.category}</span>
              <span style={{ color: "var(--text-tertiary)" }}>处置阶段</span>
              <span style={{ color: "var(--text-secondary)" }}>{detailEvent.stage}</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="shrink-0 text-center"
        style={{
          padding: "6px 16px", fontSize: 11, color: "var(--text-dim)",
          borderTop: "1px solid var(--border-primary)", backgroundColor: "var(--bg-secondary)",
        }}
      >
        数据为测试数据，仅供原型展示使用 &middot; {drillFilteredEvents.length} 条事件
      </div>
    </div>
  )
}
