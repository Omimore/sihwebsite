"use client"

import { useMemo, useState } from "react"
import useSWRMutation from "swr/mutation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
} from "recharts"
import Header from "./header"
import Hero from "./hero"
import FiltersPanel from "./filters-panel"
import DashboardCards from "./dashboard-cards"
import ForecastTable from "./forecast-table"
import ChartsSection from "./charts"
import Footer from "./footer"

// Data type definitions
export type ForecastRow = {
  material: string
  forecastQty: number
  confidence: number
  suggestedDate: string
}
export type TimeSeriesPoint = { date: string; demand: number }
export type CategoryPoint = { name: string; value: number }
export type PredictResponse = {
  summary: {
    totalDemand: number
    accuracy: number
    stockCoveragePct: number
    costOptimizationNote: string
  }
  table: ForecastRow[]
  timeSeries: TimeSeriesPoint[]
  byCategory: CategoryPoint[]
  costBreakdown: CategoryPoint[]
}
type Filters = {
  location: string | undefined
  towerType: string | undefined
  period: string | undefined
  geographicZone: string | undefined
}

async function postPredict(url: string, { arg }: { arg: any }) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg),
  })
  if (!res.ok) throw new Error("Failed to fetch forecast")
  return (await res.json()) as PredictResponse
}

const PIE_COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

export default function SmartDemandDashboard() {
  const [filters, setFilters] = useState<Filters>({
    location: undefined,
    towerType: undefined,
    period: undefined,
    geographicZone: undefined
  })

  const { trigger, isMutating, data, error } = useSWRMutation<PredictResponse>("/api/predict", postPredict)

  const handleGenerate = () => {
    return trigger(filters)
  }

  const hasData = !!data && !error

  const topSummary = useMemo(
    () =>
      data?.summary ?? {
        totalDemand: 0,
        accuracy: 0,
        stockCoveragePct: 0,
        costOptimizationNote: "Run a forecast to see insights.",
      },
    [data],
  )

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 py-6 md:py-8">
        <Hero />
        <section aria-labelledby="filters" className="mt-6 md:mt-8">
          <Card className="bg-card">
            <CardHeader className="pb-2">
              <CardTitle id="filters" className="text-base md:text-lg">
                Configure Forecast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FiltersPanel
                filters={filters}
                onChange={setFilters}
                onAction={handleGenerate}
                isLoading={isMutating}
                buttonText="Generate Forecast"
              />
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="kpis" className="mt-6 md:mt-8">
          <DashboardCards
            totalDemand={topSummary.totalDemand}
            accuracy={topSummary.accuracy}
            stockCoveragePct={topSummary.stockCoveragePct}
            costOptimizationNote={topSummary.costOptimizationNote}
            loading={isMutating && !hasData}
          />
        </section>

        <section aria-labelledby="results" className="mt-6 md:mt-8">
          <div className="flex items-center justify-between">
            <h2 id="results" className="text-lg md:text-xl font-semibold text-pretty">
              Forecast Results
            </h2>
            {error ? <p className="text-destructive text-sm">Could not load forecast. Try again.</p> : null}
          </div>
          <Separator className="my-4" />
          <div className={cn("grid gap-6", "lg:grid-cols-3")}>
            <div className="lg:col-span-2">
              <ForecastTable rows={data?.table ?? []} loading={isMutating && !hasData} />
            </div>
            <Card className="lg:col-span-1">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Cost Distribution</CardTitle>
              </CardHeader>
              <CardContent className="h-72 overflow-hidden">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data?.costBreakdown ?? []}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      isAnimationActive={!(isMutating && !hasData)}
                    >
                      {(data?.costBreakdown ?? []).map((_, idx) => (
                        <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </section>

        <section aria-labelledby="charts" className="mt-6 md:mt-10">
          <ChartsSection
            timeSeries={data?.timeSeries ?? []}
            byCategory={data?.byCategory ?? []}
            loading={isMutating && !hasData}
          />
        </section>
      </main>
      <Footer />
    </div>
  )
}