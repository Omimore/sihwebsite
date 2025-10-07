import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Props = {
  currentStock: number
  forecastNextMonth: number
  stockGap: number
  optimizationScore: number // 0..100
  loading?: boolean
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card className="bg-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold">{value}</div>
        {hint ? <p className="text-xs text-muted-foreground mt-1">{hint}</p> : null}
      </CardContent>
    </Card>
  )
}

export default function InventorySummaryCards({
  currentStock,
  forecastNextMonth,
  stockGap,
  optimizationScore,
  loading,
}: Props) {
  const fmt = (n: number) => Intl.NumberFormat().format(n)
  const cs = loading ? "—" : fmt(currentStock)
  const fd = loading ? "—" : fmt(forecastNextMonth)
  const gap = loading ? "—" : `${stockGap >= 0 ? "+" : ""}${fmt(stockGap)}`
  const score = loading ? "—" : `${Math.round(optimizationScore)}%`

  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Stat label="Current Stock (Units)" value={cs} />
      <Stat label="Forecasted Demand (Next Month)" value={fd} />
      <Stat label="Stock Gap" value={gap} hint="Surplus (+) or Shortage (−)" />
      <Stat label="Optimization Score" value={score} hint="Higher is better" />
    </div>
  )
}
