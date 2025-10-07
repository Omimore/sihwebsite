"use client"

import { useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartContainer, ChartTooltip, ChartLegend } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell, Tooltip } from "recharts"
import Link from "next/link"

type Row = {
  Project_ID: string
  Year: number
  Month: number
  BudgetCr: number
  Project_Location: string
  Tower_Type: string
  Substation_Type: string
  Geographic_Zone: string
  Material: string
  Historical: number
  Forecast: number
}

function generateMockData(): Row[] {
  const projects = ["P100", "P200", "P300", "P400", "P500"]
  const locations = ["Uttar Pradesh", "Maharashtra", "Gujarat", "Karnataka", "West Bengal"]
  const zones = ["North", "South", "East", "West", "Central"]
  const materials = ["Steel", "Cables", "Transformers", "Insulators", "Poles"]
  const towerTypes = ["220kV", "400kV", "765kV"]
  const substations = ["AIS", "GIS"]

  const rows: Row[] = []
  for (const y of [2023, 2024, 2025]) {
    for (let m = 1; m <= 12; m++) {
      for (let i = 0; i < 6; i++) {
        const Forecast = Math.floor(120 + Math.random() * 200)
        const Historical = Math.max(60, Math.floor(Forecast * (0.85 + Math.random() * 0.3)))
        rows.push({
          Project_ID: projects[(i + m) % projects.length],
          Year: y,
          Month: m,
          BudgetCr: Math.floor(40 + Math.random() * 180),
          Project_Location: locations[(i + y + m) % locations.length],
          Tower_Type: towerTypes[(i + m) % towerTypes.length],
          Substation_Type: substations[(i + y) % substations.length],
          Geographic_Zone: zones[(i + m + y) % zones.length],
          Material: materials[(i + m) % materials.length],
          Historical,
          Forecast,
        })
      }
    }
  }
  return rows
}

const MOCK = generateMockData()

function formatMonth(y: number, m: number) {
  return `${y}-${String(m).padStart(2, "0")}`
}

export default function ReportsDashboard() {
  // filters
  const years = useMemo(() => ["all", ...Array.from(new Set(MOCK.map((r) => r.Year))).sort()], [])
  const months = ["all", ...Array.from({ length: 12 }, (_, i) => i + 1)]
  const locations = useMemo(() => ["all", ...Array.from(new Set(MOCK.map((r) => r.Project_Location))).sort()], [])
  const materials = useMemo(() => ["all", ...Array.from(new Set(MOCK.map((r) => r.Material))).sort()], [])
  const zones = useMemo(() => ["all", ...Array.from(new Set(MOCK.map((r) => r.Geographic_Zone))).sort()], [])

  const [year, setYear] = useState<string>("all")
  const [month, setMonth] = useState<string>("all")
  const [location, setLocation] = useState<string>("all")
  const [material, setMaterial] = useState<string>("all")
  const [zone, setZone] = useState<string>("all")
  const [query, setQuery] = useState(0) // bump to recompute

  const filtered = useMemo(() => {
    return MOCK.filter(
      (r) =>
        (year === "all" || r.Year === Number(year)) &&
        (month === "all" || r.Month === Number(month)) &&
        (location === "all" || r.Project_Location === location) &&
        (material === "all" || r.Material === material) &&
        (zone === "all" || r.Geographic_Zone === zone),
    )
  }, [year, month, location, material, zone, query])

  // KPIs
  const kpis = useMemo(() => {
    const totalProjects = new Set(filtered.map((r) => r.Project_ID)).size
    const totalBudget = filtered.reduce((s, r) => s + r.BudgetCr, 0)
    const acc = filtered.length
      ? 100 *
        (1 -
          filtered.reduce((s, r) => s + Math.abs(r.Forecast - r.Historical), 0) /
            filtered.reduce((s, r) => s + (r.Historical || 1), 0))
      : 0
    return {
      totalProjects,
      totalBudget,
      avgAccuracy: Math.max(0, Math.min(100, acc)),
    }
  }, [filtered])

  // Table data
  const tableRows = filtered.slice(0, 200).map((r) => {
    const pctErr = r.Historical ? ((r.Forecast - r.Historical) / r.Historical) * 100 : 0
    return {
      Project_ID: r.Project_ID,
      Year: r.Year,
      Month: r.Month,
      Material: r.Material,
      Forecast: r.Forecast,
      Historical: r.Historical,
      PctError: pctErr,
      BudgetCr: r.BudgetCr,
    }
  })

  // Charts
  const timeSeries = useMemo(() => {
    const map = new Map<string, { t: string; Forecast: number; Historical: number }>()
    for (const r of filtered) {
      const key = formatMonth(r.Year, r.Month)
      if (!map.has(key)) map.set(key, { t: key, Forecast: 0, Historical: 0 })
      const v = map.get(key)!
      v.Forecast += r.Forecast
      v.Historical += r.Historical
    }
    return Array.from(map.values()).sort((a, b) => a.t.localeCompare(b.t))
  }, [filtered])

  const budgetByProject = useMemo(() => {
    const map = new Map<string, number>()
    for (const r of filtered) map.set(r.Project_ID, (map.get(r.Project_ID) || 0) + r.BudgetCr)
    return Array.from(map.entries())
      .map(([Project_ID, BudgetCr]) => ({ Project_ID, BudgetCr }))
      .sort((a, b) => b.BudgetCr - a.BudgetCr)
      .slice(0, 12)
  }, [filtered])

  const materialShare = useMemo(() => {
    const map = new Map<string, number>()
    for (const r of filtered) map.set(r.Material, (map.get(r.Material) || 0) + r.Forecast)
    return Array.from(map.entries()).map(([Material, value]) => ({ Material, value }))
  }, [filtered])

  function onExportCSV() {
    const headers = ["Project_ID,Year,Month,Material,Forecast,Historical,PctError,BudgetCr"]
    const rows = tableRows.map((r) =>
      [r.Project_ID, r.Year, r.Month, r.Material, r.Forecast, r.Historical, r.PctError.toFixed(2), r.BudgetCr].join(
        ",",
      ),
    )
    const csv = [headers.join(","), ...rows].join("\n")
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "smartdemand-report.csv"
    a.click()
    URL.revokeObjectURL(url)
  }

  function onDownloadPDF() {
    // Simple print to PDF approach
    const w = window.open("", "_blank")
    if (!w) return
    w.document.write(
      `<html><head><title>SmartDemand Report</title></head><body>${document.body.innerHTML}</body></html>`,
    )
    w.document.close()
    w.focus()
    w.print()
    w.close()
  }

  // AI Insights (simulated)
  const insights = useMemo(() => {
    if (timeSeries.length === 0) return "No data for selected filters."
    const last = timeSeries[timeSeries.length - 1]
    const diff = last.Historical ? ((last.Forecast - last.Historical) / last.Historical) * 100 : 0
    const regionTop = zones.length ? zones[0] : "selected regions"
    return `Recent period shows a ${diff >= 0 ? diff.toFixed(1) + "% increase" : Math.abs(diff).toFixed(1) + "% decrease"} in forecast vs historical demand. Budget is concentrated across top projects, and ${regionTop} continue to lead activity.`
  }, [timeSeries, zones])

  return (
    <main className="reports-theme-scope min-h-screen">
      <section className="mx-auto max-w-7xl p-4 md:p-6 lg:p-8">
        {/* Back button */}
        <div className="mb-4 md:mb-6">
          <Button asChild variant="outline" size="sm">
            <Link href="/">← Back</Link>
          </Button>
        </div>
        {/* Filters */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[320px_1fr]">
          <aside className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-balance">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Select onValueChange={(v) => setYear(v)} value={year}>
                  <SelectTrigger>
                    <SelectValue placeholder="Year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    {years.map((y) => (
                      <SelectItem key={y} value={String(y)}>
                        {y}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select onValueChange={(v) => setMonth(v)} value={month}>
                  <SelectTrigger>
                    <SelectValue placeholder="Month" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    {months.map((m) => (
                      <SelectItem key={m} value={String(m)}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select onValueChange={(v) => setLocation(v)} value={location}>
                  <SelectTrigger>
                    <SelectValue placeholder="Project Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    {locations.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select onValueChange={(v) => setMaterial(v)} value={material}>
                  <SelectTrigger>
                    <SelectValue placeholder="Material" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    {materials.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select onValueChange={(v) => setZone(v)} value={zone}>
                  <SelectTrigger>
                    <SelectValue placeholder="Geographic Zone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    {zones.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-2">
                  <Button onClick={() => setQuery((q) => q + 1)} className="w-full">
                    Generate Report
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-balance">Export</CardTitle>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Button variant="secondary" onClick={onDownloadPDF}>
                  Download as PDF
                </Button>
                <Button variant="outline" onClick={onExportCSV}>
                  Export as CSV
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-balance">AI Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">{insights}</p>
                <Button variant="ghost" onClick={() => alert(insights)}>
                  Generate AI Insights
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Report viewer */}
          <section className="space-y-6">
            {/* KPIs */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Total Projects</CardTitle>
                </CardHeader>
                <CardContent className="text-3xl font-semibold">{kpis.totalProjects}</CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Total Budget (₹ Cr)</CardTitle>
                </CardHeader>
                <CardContent className="text-3xl font-semibold">{kpis.totalBudget.toLocaleString()}</CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Avg Forecast Accuracy</CardTitle>
                </CardHeader>
                <CardContent className="text-3xl font-semibold">{kpis.avgAccuracy.toFixed(1)}%</CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <Card className="col-span-1">
                <CardHeader>
                  <CardTitle>Forecast vs Historical Over Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      Forecast: { label: "Forecast", color: "hsl(var(--chart-1))" },
                      Historical: { label: "Historical", color: "hsl(var(--chart-2))" },
                    }}
                    className="h-64 overflow-hidden rounded-md !aspect-auto"
                  >
                    <LineChart data={timeSeries} margin={{ top: 8, right: 12, bottom: 8, left: 12 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="t" />
                      <YAxis />
                      <ChartTooltip cursor={{ strokeDasharray: "3 3" }} />
                      <ChartLegend />
                      <Line
                        type="monotone"
                        dataKey="Forecast"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                        dot={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="Historical"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="col-span-1">
                <CardHeader>
                  <CardTitle>Budget per Project</CardTitle>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{ BudgetCr: { label: "Budget (₹ Cr)", color: "hsl(var(--chart-3))" } }}
                    className="h-64 overflow-hidden rounded-md !aspect-auto"
                  >
                    <BarChart
                      data={budgetByProject}
                      margin={{ top: 8, right: 16, bottom: 8, left: 12 }}
                      barCategoryGap={24}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="Project_ID" />
                      <YAxis />
                      <ChartTooltip />
                      <Bar dataKey="BudgetCr" fill="hsl(var(--chart-3))" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card className="col-span-1 lg:col-span-2">
                <CardHeader>
                  <CardTitle>Material Demand Share</CardTitle>
                </CardHeader>
              <CardContent>
                  <ChartContainer
                    config={{ value: { label: "Forecast Share", color: "hsl(var(--chart-4))" } }}
                    className="h-64 overflow-hidden rounded-md"
                  >
                    <PieChart margin={{ top: 8, right: 16, bottom: 8, left: 12 }}>
                      <Tooltip />
                      <Pie data={materialShare} dataKey="value" nameKey="Material" outerRadius={100}>
                        {materialShare.map((_, i) => {
                          const colorVar = [`--chart-1`, `--chart-2`, `--chart-3`, `--chart-4`, `--chart-5`][i % 5]
                          return <Cell key={i} fill={`hsl(var(${colorVar}))`} />
                        })}
                      </Pie>
                    </PieChart>
                  </ChartContainer>
                  {/* Add detailed table for Material Demand Share */}
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-sm border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 px-3 py-1 text-left">Material</th>
                          <th className="border border-gray-300 px-3 py-1 text-right">Forecast Share</th>
                        </tr>
                      </thead>
                      <tbody>
                        {materialShare.map((item, idx) => {
                          const colorVar = [`--chart-1`, `--chart-2`, `--chart-3`, `--chart-4`, `--chart-5`][idx % 5]
                          return (
                            <tr key={idx} className="border border-gray-300">
                              <td className="border border-gray-300 px-3 py-1 flex items-center gap-2">
                                <span
                                  className="inline-block w-4 h-4 rounded-sm"
                                  style={{ backgroundColor: `hsl(var(${colorVar}))` }}
                                />
                                {item.Material}
                              </td>
                              <td className="border border-gray-300 px-3 py-1 text-right">{item.value.toLocaleString()}</td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Table */}
            <Card>
              <CardHeader>
                <CardTitle>Report Table</CardTitle>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="py-2 pr-4 text-left">Project ID</th>
                      <th className="py-2 pr-4 text-left">Year</th>
                      <th className="py-2 pr-4 text-left">Month</th>
                      <th className="py-2 pr-4 text-left">Material</th>
                      <th className="py-2 pr-4 text-right">Forecast</th>
                      <th className="py-2 pr-4 text-right">Historical</th>
                      <th className="py-2 pr-4 text-right">% Error</th>
                      <th className="py-2 pr-0 text-right">Budget (₹ Cr)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableRows.map((r, i) => (
                      <tr key={i} className="border-b last:border-0">
                        <td className="py-2 pr-4">{r.Project_ID}</td>
                        <td className="py-2 pr-4">{r.Year}</td>
                        <td className="py-2 pr-4">{r.Month}</td>
                        <td className="py-2 pr-4">{r.Material}</td>
                        <td className="py-2 pr-4 text-right">{r.Forecast}</td>
                        <td className="py-2 pr-4 text-right">{r.Historical}</td>
                        <td className="py-2 pr-4 text-right">{r.PctError.toFixed(2)}%</td>
                        <td className="py-2 pr-0 text-right">{r.BudgetCr.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </section>
        </div>
      </section>
    </main>
  )
}
