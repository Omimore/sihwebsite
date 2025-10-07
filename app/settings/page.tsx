import { Suspense } from "react"
import { SettingsPage } from "@/components/settings/settings-page"

export default function Page() {
  return (
    <main className="p-4 md:p-6 lg:p-8">
      <Suspense fallback={<div className="text-sm opacity-70">Loading settings…</div>}>
        <SettingsPage />
      </Suspense>
    </main>
  )
}
