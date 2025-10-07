"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UserProfileCard } from "./user-profile-card"
import { SystemPreferencesCard } from "./system-preferences-card"
import { ModelDataConfigCard } from "./model-data-config-card"
import { AboutCard } from "./about-card"

export function SettingsPage() {
  const router = useRouter()

  return (
    <section className="mx-auto max-w-6xl space-y-6">
      <header className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="sr-only">Back</span>
        </Button>
        <h1 className="text-2xl md:text-3xl font-semibold text-pretty">Settings</h1>
      </header>

      <Tabs defaultValue="account" className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto">
          <TabsTrigger value="account">User Profile & Account</TabsTrigger>
          <TabsTrigger value="preferences">System Preferences</TabsTrigger>
          <TabsTrigger value="model">Model & Data Configuration</TabsTrigger>
        </TabsList>

        <TabsContent value="account" className="mt-4">
          <div className="grid grid-cols-1 gap-4 md:gap-6 lg:gap-8">
            <UserProfileCard />
          </div>
        </TabsContent>

        <TabsContent value="preferences" className="mt-4">
          <div className="grid grid-cols-1 gap-4 md:gap-6 lg:gap-8">
            <SystemPreferencesCard />
          </div>
        </TabsContent>

        <TabsContent value="model" className="mt-4">
          <div className="grid grid-cols-1 gap-4 md:gap-6 lg:gap-8">
            <ModelDataConfigCard />
            <AboutCard />
          </div>
        </TabsContent>
      </Tabs>
    </section>
  )
}