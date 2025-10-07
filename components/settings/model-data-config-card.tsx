"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/components/ui/use-toast"

export function ModelDataConfigCard() {
  const { toast } = useToast()
  const [apiUrl, setApiUrl] = useState(
    localStorage.getItem("model-data-config")
      ? JSON.parse(localStorage.getItem("model-data-config")).apiUrl
      : "https://api.smartdemand.local/forecast",
  )
  const [refreshHours, setRefreshHours] = useState(
    localStorage.getItem("model-data-config")
      ? JSON.parse(localStorage.getItem("model-data-config")).refreshHours
      : "24",
  )
  const [retrainCron, setRetrainCron] = useState(
    localStorage.getItem("model-data-config")
      ? JSON.parse(localStorage.getItem("model-data-config")).retrainCron
      : "0 3 * * 0",
  ) // weekly Sun 3am
  const [isRetraining, setIsRetraining] = useState(false)
  const [progress, setProgress] = useState(0)

  function testConnection() {
    // Simulated API "ping"
    setTimeout(() => {
      toast({ title: "API reachable", description: "Successfully connected to the model endpoint." })
    }, 600)
  }

  function syncDataset() {
    toast({ title: "Sync started", description: "Fetching the latest dataset…" })
    setTimeout(() => {
      toast({ title: "Sync complete", description: "Dataset is up to date." })
    }, 1200)
  }

  function retrainModel() {
    setIsRetraining(true)
    setProgress(0)
  }

  // Simulate a progress bar animation
  useEffect(() => {
    if (!isRetraining) return
    const id = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 8)
        if (next >= 100) {
          clearInterval(id)
          setIsRetraining(false)
          setTimeout(() => {
            toast({ title: "Retrain complete", description: "The forecasting model has been retrained." })
          }, 150)
        }
        return next
      })
    }, 220)
    return () => clearInterval(id)
  }, [isRetraining, toast])

  function onSave() {
    localStorage.setItem("model-data-config", JSON.stringify({ apiUrl, refreshHours, retrainCron }))
    toast({ title: "Configuration saved", description: "Model and data settings updated." })
  }

  return (
    <Card className="rounded-2xl shadow-sm transition-shadow hover:shadow-md">
      <CardHeader>
        <CardTitle>Model & Data Configuration</CardTitle>
        <CardDescription>Manage model endpoint and data refresh schedules.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="api-url">Model API URL</Label>
            <Input id="api-url" value={apiUrl} onChange={(e) => setApiUrl(e.target.value)} placeholder="https://…" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="refresh-hrs">Data Refresh Interval (hours)</Label>
            <Input
              id="refresh-hrs"
              inputMode="numeric"
              value={refreshHours}
              onChange={(e) => setRefreshHours(e.target.value)}
            />
          </div>
          <div className="grid gap-2 md:col-span-2">
            <Label htmlFor="retrain-sched">Model Retrain Schedule (cron)</Label>
            <Input
              id="retrain-sched"
              value={retrainCron}
              onChange={(e) => setRetrainCron(e.target.value)}
              placeholder="0 3 * * 0"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" className="rounded-2xl" onClick={testConnection}>
            Test API Connection
          </Button>
          <Button variant="outline" className="rounded-2xl bg-transparent" onClick={syncDataset}>
            Sync Latest Dataset
          </Button>
          <Button className="rounded-2xl" onClick={retrainModel} disabled={isRetraining}>
            Retrain Model
          </Button>
          <Button className="rounded-2xl" variant="ghost" onClick={onSave}>
            Save
          </Button>
        </div>

        {isRetraining && (
          <div className="rounded-xl border p-3">
            <div className="mb-2 text-sm font-medium">Retraining in progress…</div>
            <Progress value={progress} />
          </div>
        )}
      </CardContent>
      <CardFooter className="text-xs opacity-70">Ensure the API URL is accessible from this environment.</CardFooter>
    </Card>
  )
}
