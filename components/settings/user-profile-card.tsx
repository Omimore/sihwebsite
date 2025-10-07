"use client"

import { useEffect, useState } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/components/ui/use-toast"

export function UserProfileCard() {
  const { toast } = useToast()
  const [name, setName] = useState("A. Sharma")
  const [role] = useState("Project Manager")
  const [email] = useState("asharma@example.com")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState("en")

  // Apply dark mode to <html> and persist
  useEffect(() => {
    // initialize from localStorage
    const saved = localStorage.getItem("theme")
    if (saved === "dark") {
      document.documentElement.classList.add("dark")
      setDarkMode(true)
    } else if (saved === "light") {
      document.documentElement.classList.remove("dark")
      setDarkMode(false)
    }
  }, [])

  function applyDarkMode(next: boolean) {
    if (next) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
    setDarkMode(next)
  }

  function onSave() {
    toast({ title: "Profile updated", description: "Your account details were saved successfully." })
  }

  return (
    <Card className="rounded-2xl shadow-sm transition-shadow hover:shadow-md">
      <CardHeader>
        <CardTitle>User Profile & Account</CardTitle>
        <CardDescription>Manage your personal information, preferences, and security.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarFallback>{name?.[0] ?? "U"}</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <p className="font-medium">{name}</p>
            <p className="text-xs opacity-70">{role}</p>
            <p className="text-xs opacity-70">{email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="phone">Phone number</Label>
            <Input id="phone" placeholder="+91 9XXXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">Hindi</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border p-3">
          <div>
            <p className="font-medium">Dark Mode</p>
            <p className="text-xs opacity-70">Switch between light and dark themes.</p>
          </div>
          <Switch checked={darkMode} onCheckedChange={applyDarkMode} aria-label="Toggle dark mode" />
        </div>

        <div className="flex gap-3">
          <Button className="rounded-2xl" onClick={onSave}>
            Save Changes
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
