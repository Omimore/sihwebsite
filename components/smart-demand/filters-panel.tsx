"use client"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"

type Props = {
  filters: {
    location?: string
    towerType?: string
    period?: string
    geographicZone?: string // 1. Added new filter to props
  }
  onChange: (next: Props["filters"]) => void
  onAction: () => void
  isLoading: boolean
  buttonText: string
}

const LOCATIONS = [
  "Punjab", "Tamil Nadu", "Assam", "West Bengal", "Maharashtra",
  "Rajasthan", "Kerala", "Uttar Pradesh", "Odisha", "Gujarat"
]
const TOWER_TYPES = ["Transmission", "Distribution", "Substation"]
const PERIODS = ["Next 30 days", "Next 90 days", "Next 180 days"]

// 2. Defined the new options
const GEOGRAPHIC_ZONES = [
  "East", "West", "North", "South", "North-East",
  "North-West", "South-East", "South-West"
]

export default function FiltersPanel({ filters, onChange, onAction, isLoading, buttonText }: Props) {
  return (
    // 3. Adjusted the grid to handle 5 items (4 dropdowns + 1 button)
    <div className="grid gap-4 md:grid-cols-5">
      <div className="space-y-1">
        <Label>Project Location</Label>
        <Select value={filters.location} onValueChange={(v) => onChange({ ...filters, location: v })}>
          <SelectTrigger><SelectValue placeholder="Choose location" /></SelectTrigger>
          <SelectContent>{LOCATIONS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label>Tower Type</Label>
        <Select value={filters.towerType} onValueChange={(v) => onChange({ ...filters, towerType: v })}>
          <SelectTrigger><SelectValue placeholder="Choose tower type" /></SelectTrigger>
          <SelectContent>{TOWER_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label>Time Period</Label>
        <Select value={filters.period} onValueChange={(v) => onChange({ ...filters, period: v })}>
          <SelectTrigger><SelectValue placeholder="Choose period" /></SelectTrigger>
          <SelectContent>{PERIODS.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
        </Select>
      </div>

      {/* 4. Added the new Geographic Zone dropdown */}
      <div className="space-y-1">
        <Label>Geographic Zone</Label>
        <Select value={filters.geographicZone} onValueChange={(v) => onChange({ ...filters, geographicZone: v })}>
          <SelectTrigger><SelectValue placeholder="Choose zone" /></SelectTrigger>
          <SelectContent>{GEOGRAPHIC_ZONES.map((z) => <SelectItem key={z} value={z}>{z}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      
      <div className="flex items-end">
        <Button
          onClick={onAction}
          // 5. Updated button logic to require the new filter
          disabled={isLoading || !filters.location || !filters.towerType || !filters.period || !filters.geographicZone}
          className="w-full h-12 text-base"
        >
          {isLoading ? (
            <><Spinner className="mr-2 h-4 w-4" /> Please wait...</>
          ) : (
            buttonText
          )}
        </Button>
      </div>
    </div>
  )
}