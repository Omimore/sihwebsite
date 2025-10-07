"use client"

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { MaterialInsight, RegionPoint, CostPoint } from "./inventory-optimization"

type Props = {
  materials: MaterialInsight[]
  regions: RegionPoint[]
  costTrend: CostPoint[]
  loading?: boolean
}

export default function InventoryCharts({ materials, regions, costTrend, loading }: Props) {
  // This transformation is correct, it creates the data structure for the chart.
  const materialData = materials.map((m) => ({
    name: m.material,
    current: m.currentStock,
    forecast: m.forecastDemand,
  }))

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Current Stock vs Forecast (by Material)</CardTitle>
        </CardHeader>
        <CardContent className="h-72 overflow-hidden">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={materialData} margin={{ top: 8, right: 16, bottom: 8, left: 12 }}>
              <XAxis dataKey="name" tickMargin={8} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="current"
                name="Current Stock"
                fill="#2563eb" // GUARANTEED FIX: Hardcoded blue color
                isAnimationActive={!loading}
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="forecast"
                name="Forecast Demand"
                fill="#f97316" // GUARANTEED FIX: Hardcoded orange color
                isAnimationActive={!loading}
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Stock Distribution by Location</CardTitle>
        </CardHeader>
        <CardContent className="h-72 overflow-hidden">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regions} margin={{ top: 8, right: 16, bottom: 8, left: 12 }}>
              <XAxis dataKey="name" tickMargin={8} />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="stock"
                name="Units"
                fill="#16a34a" // GUARANTEED FIX: Hardcoded green color
                isAnimationActive={!loading}
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="lg:col-span-3">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Procurement Cost Trend</CardTitle>
        </CardHeader>
        <CardContent className="h-72 overflow-hidden">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={costTrend} margin={{ top: 8, right: 16, bottom: 8, left: 12 }}>
              <XAxis dataKey="date" tickMargin={8} />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="cost"
                name="Cost"
                stroke="#9333ea" // GUARANTEED FIX: Hardcoded purple color
                strokeWidth={2}
                dot={false}
                isAnimationActive={!loading}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}