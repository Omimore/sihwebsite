"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { Button } from "@/components/ui/button"

export function SystemPreferencesCard() {
  const { toast } = useToast()
  const [notifications, setNotifications] = useState(() => {
    const savedPreferences = localStorage.getItem("system-preferences")
    return savedPreferences ? JSON.parse(savedPreferences).notifications : true
  })
  const [emailAlerts, setEmailAlerts] = useState(() => {
    const savedPreferences = localStorage.getItem("system-preferences")
    return savedPreferences ? JSON.parse(savedPreferences).emailAlerts : true
  })
  const [autoBackup, setAutoBackup] = useState(() => {
    const savedPreferences = localStorage.getItem("system-preferences")
    return savedPreferences ? JSON.parse(savedPreferences).autoBackup : false
  })
  const [compact, setCompact] = useState(() => {
    const savedPreferences = localStorage.getItem("system-preferences")
    return savedPreferences ? JSON.parse(savedPreferences).compact : false
  })
  const [defaultView, setDefaultView] = useState(() => {
    const savedPreferences = localStorage.getItem("system-preferences")
    return savedPreferences ? JSON.parse(savedPreferences).defaultView : "dashboard"
  })

  function onSave() {
    localStorage.setItem(
      "system-preferences",
      JSON.stringify({ notifications, emailAlerts, autoBackup, compact, defaultView }),
    )
    toast({ title: "Preferences saved", description: "Your system preferences were updated." })
  }

  return (
    <Card className="rounded-2xl shadow-sm transition-shadow hover:shadow-md">
      <CardHeader>
        <CardTitle>System Preferences</CardTitle>
        <CardDescription>Configure app-wide preferences and defaults.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid gap-3 md:grid-cols-2">
          <ToggleRow label="Enable Notifications" checked={notifications} onChange={setNotifications} />
          <ToggleRow label="Email Alerts for Forecast Updates" checked={emailAlerts} onChange={setEmailAlerts} />
          <ToggleRow label="Auto Backup Reports" checked={autoBackup} onChange={setAutoBackup} />
          <ToggleRow label="Compact View Mode" checked={compact} onChange={setCompact} />
        </div>

        <div className="grid gap-2 max-w-sm">
          <Label>Default Dashboard View</Label>
          <Select value={defaultView} onValueChange={setDefaultView}>
            <SelectTrigger>
              <SelectValue placeholder="Choose default view" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dashboard">Dashboard</SelectItem>
              <SelectItem value="reports">Reports</SelectItem>
              <SelectItem value="forecasts">Forecasts</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="text-xs opacity-70">System version: v1.2.0 – Stable Release</div>

        <div>
          <Button className="rounded-2xl" onClick={onSave}>
            Save Preferences
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (val: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border p-3">
      <span className="font-medium">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} aria-label={label} />
    </div>
  )
}
