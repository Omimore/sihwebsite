import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"

import type { ForecastRow } from "./dashboard"

type Props = {
  rows: ForecastRow[]
  loading?: boolean
}

export default function ForecastTable({ rows, loading }: Props) {
  return (
    <Card className="p-0 overflow-hidden">
      <Table>
        <TableCaption className="text-muted-foreground">
          {loading ? "Fetching forecast..." : "Material demand forecast"}
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Material Name</TableHead>
            <TableHead className="text-right">Forecast Quantity</TableHead>
            <TableHead className="text-right">Confidence</TableHead>
            <TableHead className="text-right">Suggested Procurement Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 && !loading ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-muted-foreground">
                No results yet. Configure filters and click Generate Forecast.
              </TableCell>
            </TableRow>
          ) : null}
          {rows.map((r) => (
            <TableRow key={`${r.material}-${r.suggestedDate}`}>
              <TableCell className="font-medium">{r.material}</TableCell>
              <TableCell className="text-right">{Intl.NumberFormat().format(r.forecastQty)}</TableCell>
              <TableCell className="text-right">{Math.round(r.confidence * 100)}%</TableCell>
              <TableCell className="text-right">{new Date(r.suggestedDate).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
