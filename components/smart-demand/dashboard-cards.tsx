import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Props = {
  totalDemand: number
  accuracy: number // 0..1
  stockCoveragePct: number // 0..1
  costOptimizationNote: string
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

export default function DashboardCards({
  totalDemand,
  accuracy,
  stockCoveragePct,
  costOptimizationNote,
  loading,
}: Props) {
  const td = loading ? "—" : Intl.NumberFormat().format(totalDemand)
  const acc = loading ? "—" : `${Math.round(accuracy * 100)}%`
  const stock = loading ? "—" : `${Math.round(stockCoveragePct * 100)}%`
  const note = loading ? "Fetching insights..." : costOptimizationNote

  return (
    <div className="grid gap-4 md:grid-cols-4">
      <Stat label="Total Material Demand (Predicted)" value={td} />
      <Stat label="Forecast Accuracy" value={acc} hint="Est. model accuracy" />
      <Stat label="Current Stock Coverage" value={stock} hint="Stock vs. required" />
      <Stat label="Cost Optimization Insights" value={"View"} hint={note} />
    </div>
  )
}
