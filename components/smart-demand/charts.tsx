"use client"

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CategoryPoint, TimeSeriesPoint } from "./dashboard"

type Props = {
  timeSeries: TimeSeriesPoint[]
  byCategory?: CategoryPoint[]
  loading?: boolean
}

export default function ChartsSection({ timeSeries, byCategory, loading }: Props) {
  // This component no longer needs costBreakdown
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Material Demand Over Time</CardTitle>
        </CardHeader>
        <CardContent className="h-72 overflow-hidden px-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={timeSeries} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
              <XAxis dataKey="date" tickMargin={8} />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="demand"
                name="Demand"
                stroke="#8884d8"
                strokeWidth={2}
                dot={false}
                isAnimationActive={!loading}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Demand by Category</CardTitle>
        </CardHeader>
        <CardContent className="h-72 overflow-hidden px-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byCategory} margin={{ top: 8, right: 16, bottom: 8, left: 12 }}>
              <XAxis dataKey="name" tickMargin={8} />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="value"
                name="Units"
                fill="#16a34a"
                isAnimationActive={!loading}
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* The Pie Chart has been removed from this component */}
    </div>
  )
}