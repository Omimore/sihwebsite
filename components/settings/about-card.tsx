import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function AboutCard() {
  return (
    <Card className="rounded-2xl shadow-sm transition-shadow hover:shadow-md">
      <CardHeader>
        <CardTitle>About SmartDemand</CardTitle>
        <CardDescription>Version, credits, and documentation</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm opacity-80">
          SmartDemand v1.2.0 – Stable Release
          <br />
          Built with Next.js & shadcn/ui.
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="rounded-2xl bg-transparent">
            <Link href="https://vercel.com/docs" target="_blank" rel="noreferrer">
              Documentation
            </Link>
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button className="rounded-2xl" variant="destructive">
                Logout
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Logout from SmartDemand?</AlertDialogTitle>
                <AlertDialogDescription>You will be signed out of your current session.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction asChild>
                  <Link href="/logout">Confirm</Link>
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  )
}
