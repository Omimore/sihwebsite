import { NextResponse } from "next/server"

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}) as any)
  const now = new Date()

  // Simulate latency
  await new Promise((r) => setTimeout(r, 700 + Math.random() * 600))

  const location = body?.location ?? "Region"
  const towerType = body?.towerType ?? "Type"
  const period = body?.period ?? "Next 30 days"

  // Materials universe
  const materials = [
    "Steel Tower Sections",
    "Insulators",
    "Conductors",
    "Ground Wire",
    "Hardware Fittings",
    "Foundations Cement",
    "Anchor Bolts",
  ]

  // Simulated current stock and forecast demand for next month
  const rows = shuffle(materials)
    .slice(0, 6)
    .map((m, i) => {
      const currentStock = rand(100, 1000) - i * rand(0, 50)
      const forecastDemand = rand(150, 1100) + i * rand(10, 40)
      const gap = forecastDemand - currentStock
      const confidence = Number((0.7 + Math.random() * 0.25).toFixed(2))
      const suggestedQty = gap > 0 ? Math.max(gap, Math.round(gap * (0.75 + Math.random() * 0.5))) : 0
      const suggested = new Date(now)
      suggested.setDate(suggested.getDate() + rand(5, 30))
      return {
        material: m,
        currentStock: Math.max(0, currentStock),
        forecastDemand: Math.max(0, forecastDemand),
        suggestedQty: Math.max(0, suggestedQty),
        suggestedDate: suggested.toISOString(),
        confidence,
      }
    })

  const currentStockTotal = rows.reduce((a, r) => a + r.currentStock, 0)
  const forecastNextMonthTotal = rows.reduce((a, r) => a + r.forecastDemand, 0)
  const stockGap = forecastNextMonthTotal - currentStockTotal

  // Optimization score heuristic (coverage + confidence)
  const coverage = currentStockTotal / Math.max(1, forecastNextMonthTotal)
  const avgConfidence = rows.reduce((a, r) => a + r.confidence, 0) / Math.max(1, rows.length)
  const optimizationScore = Math.min(100, Math.max(0, Math.round((coverage * 0.6 + avgConfidence * 0.4) * 100)))

  // Region distribution aggregated from materials currentStock (simulated)
  // For simplicity, assign materials randomly to depots and sum currentStock
  const depots = [`${location} - Depot A`, `${location} - Depot B`]
  const depotStocks = depots.map(() => 0)
  const materialsPerDepot = Math.ceil(rows.length / depots.length)
  for (let i = 0; i < rows.length; i++) {
    const depotIndex = Math.floor(i / materialsPerDepot)
    depotStocks[depotIndex] += rows[i].currentStock
  }
  const regions = [
    { name: location, stock: depotStocks.reduce((a, b) => a + b, 0) },
    { name: depots[0], stock: depotStocks[0] },
    { name: depots[1], stock: depotStocks[1] },
  ]

  // Procurement cost trend (next 12 weeks)
  const costTrend = Array.from({ length: 12 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() + i * 7)
    return { date: d.toISOString().slice(0, 10), cost: rand(50_000, 180_000) }
  })

  return NextResponse.json({
    summary: {
      currentStockTotal,
      forecastNextMonthTotal,
      stockGap,
      optimizationScore,
    },
    materials: rows,
    regions,
    costTrend,
    meta: { location, towerType, period, optimized: Boolean(body?.optimize) },
  })
}
