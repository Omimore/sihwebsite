import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { MaterialInsight } from "./inventory-optimization"

type Props = {
  rows: MaterialInsight[]
  loading?: boolean
}

export default function InventoryInsightsTable({ rows, loading }: Props) {
  return (
    <Card className="p-0 overflow-hidden">
      <Table>
        <TableCaption className="text-muted-foreground">
          {loading ? "Computing optimal procurement plan..." : "Suggested procurement by material"}
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Material Name</TableHead>
            <TableHead className="text-right">Current Stock</TableHead>
            <TableHead className="text-right">Forecast Demand</TableHead>
            <TableHead className="text-right">Suggested Procurement Qty</TableHead>
            <TableHead className="text-right">Suggested Procurement Date</TableHead>
            <TableHead className="text-right">AI Confidence</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 && !loading ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground">
                No insights yet. Set filters and click Optimize Inventory.
              </TableCell>
            </TableRow>
          ) : null}
          {rows.map((r) => (
            <TableRow key={`${r.material}-${r.suggestedDate}`}>
              <TableCell className="font-medium">{r.material}</TableCell>
              <TableCell className="text-right">{Intl.NumberFormat().format(r.currentStock)}</TableCell>
              <TableCell className="text-right">{Intl.NumberFormat().format(r.forecastDemand)}</TableCell>
              <TableCell className="text-right">{Intl.NumberFormat().format(r.suggestedQty)}</TableCell>
              <TableCell className="text-right">{new Date(r.suggestedDate).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">{Math.round(r.confidence * 100)}%</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
