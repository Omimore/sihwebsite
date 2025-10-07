"use client"

import { useMemo, useState } from "react"
import useSWRMutation from "swr/mutation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import FiltersPanel from "../filters-panel" // Correct path
import InventorySummaryCards from "./inventory-summary-cards"
import InventoryCharts from "./inventory-charts"
import InventoryInsightsTable from "./inventory-insights-table"

// Data structure definitions
export type MaterialInsight = {
  material: string
  currentStock: number
  forecastDemand: number
  suggestedQty: number
  suggestedDate: string
  confidence: number
}
export type RegionPoint = { name: string; stock: number }
export type CostPoint = { date: string; cost: number }
export type OptimizeResponse = {
  summary: {
    currentStockTotal: number
    forecastDemandTotal: number
    stockGap: number
    optimizationScore: number
  }
  materials: MaterialInsight[]
  regions: RegionPoint[]
  costTrend: CostPoint[]
}

async function postOptimize(url: string, { arg }: { arg: any }) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg),
  })
  if (!res.ok) {
    const errorBody = await res.text()
    console.error("API Error:", errorBody)
    throw new Error("Failed to optimize inventory.")
  }
  return (await res.json()) as OptimizeResponse
}

export default function InventoryOptimization() {
  const { toast } = useToast()
  const [filters, setFilters] = useState<Partial<MaterialInsight>>({})
  const { trigger, data, isMutating, error } = useSWRMutation<OptimizeResponse>("/api/inventory/optimize", postOptimize)

  const onOptimize = async () => {
    try {
      await trigger({ ...filters })
      toast({ title: "Optimization complete", description: "Suggested procurement plan has been updated." })
    } catch (e: any) {
      toast({ title: "Optimization failed", description: e.message, variant: "destructive" })
    }
  }

  const hasData = !!data && !error
  const summary = useMemo(
    () =>
      data?.summary ?? {
        currentStockTotal: 0,
        forecastDemandTotal: 0,
        stockGap: 0,
        optimizationScore: 0,
      },
    [data],
  )

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="border-b border-border bg-background/80 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Inventory Optimization</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-3 text-2xl md:text-3xl font-semibold">Inventory Optimization</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 md:py-8">
        <section aria-labelledby="filters">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle id="filters" className="text-base md:text-lg">
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <FiltersPanel
                filters={filters}
                onChange={setFilters}
                onAction={onOptimize}
                isLoading={isMutating}
                buttonText="Optimize Inventory"
              />
            </CardContent>
          </Card>
        </section>

        <section aria-labelledby="summary" className="mt-6 md:mt-8">
          <h2 id="summary" className="sr-only">Inventory Summary</h2>
          <InventorySummaryCards
            currentStock={summary.currentStockTotal}
            forecastNextMonth={summary.forecastDemandTotal}
            stockGap={summary.stockGap}
            optimizationScore={summary.optimizationScore}
            loading={isMutating && !hasData}
          />
        </section>

        <section aria-labelledby="charts" className="mt-6 md:mt-8">
          <h2 id="charts" className="sr-only">Charts</h2>
          <InventoryCharts
            materials={data?.materials ?? []}
            regions={data?.regions ?? []}
            costTrend={data?.costTrend ?? []}
            loading={isMutating && !hasData}
          />
        </section>

        <section aria-labelledby="insights" className="mt-6 md:mt-10">
          <div className="flex items-center justify-between">
            <h2 id="insights" className="text-lg md:text-xl font-semibold">Optimization Insights</h2>
            {error ? <p className="text-destructive text-sm">Failed to load data. Try again.</p> : null}
          </div>
          <Separator className="my-4" />
          <InventoryInsightsTable rows={data?.materials ?? []} loading={isMutating && !hasData} />
        </section>
      </main>
    </div>
  )
}