// Simulated ML prediction API for SmartDemand.
// Replace this with your real model endpoint integration once available.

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
  await new Promise((r) => setTimeout(r, 900 + Math.random() * 700))

  // Simple seeded-like sample based on filters
  const location = body?.location ?? "Region"
  const towerType = body?.towerType ?? "Type"
  const period = body?.period ?? "Next 90 days"

  const materials = [
    "Steel Tower Sections",
    "Insulators",
    "Conductors",
    "Ground Wire",
    "Hardware Fittings",
    "Foundations Cement",
    "Anchor Bolts",
  ]

  const table = shuffle(materials)
    .slice(0, 6)
    .map((m, i) => {
      const qty = rand(50, 800) + i * rand(5, 20)
      const conf = Math.random() * 0.25 + 0.7 // 0.70..0.95
      const suggested = new Date(now)
      suggested.setDate(suggested.getDate() + rand(5, 45))
      return {
        material: `${m}`,
        forecastQty: qty,
        confidence: Number(conf.toFixed(2)),
        suggestedDate: suggested.toISOString(),
      }
    })

  // Remove this line to avoid redeclaration of totalDemand
  // const totalDemand = table.reduce((a, b) => a + b.forecastQty, 0)
  const accuracy = Number((0.78 + Math.random() * 0.12).toFixed(2)) // 0.78..0.90
  const stockCoveragePct = Number((0.35 + Math.random() * 0.4).toFixed(2)) // 0.35..0.75

  // Time series over next 12 weeks
  const timeSeries = Array.from({ length: 12 }).map((_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() + i * 7)
    return {
      date: d.toISOString().slice(0, 10),
      demand: rand(150, 900),
    }
  })

  // Generate Alt and Type values randomly
  const altValue = rand(300, 700)
  const typeValue = rand(300, 700)

  // Calculate totalDemand as sum of forecastQty in table
  const totalDemand = table.reduce((a, b) => a + b.forecastQty, 0)

  // Set regionValue as totalDemand
  const regionValue = totalDemand

  const byCategory = [
    { name: location, value: regionValue },
    { name: `${location} - Alt`, value: altValue },
    { name: towerType, value: typeValue },
  ]


  // Cost breakdown
  const costBreakdown = [
    { name: "Materials", value: rand(40, 60) },
    { name: "Logistics", value: rand(10, 20) },
    { name: "Labor", value: rand(15, 25) },
    { name: "Contingency", value: rand(5, 10) },
  ]

  const costOptimizationNote =
    stockCoveragePct < 0.5
      ? "Consider early procurement for critical materials with low stock coverage."
      : "Stock coverage is adequate. Optimize shipments to reduce logistics costs."

  return NextResponse.json({
    summary: {
      totalDemand,
      accuracy,
      stockCoveragePct,
      costOptimizationNote,
    },
    table,
    timeSeries,
    byCategory,
    costBreakdown,
    meta: { location, towerType, period },
  })
}
