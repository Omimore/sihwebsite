import Link from "next/link"

const NAV = [
  { href: "/", label: "Dashboard" },
  { href: "/#results", label: "Forecasts" },
  { href: "/inventory", label: "Inventory" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" }, // <-- FIXED THIS LINE
]

export default function Header() {
  return (
    <header className="border-b border-border bg-card/80 text-card-foreground backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4 h-14 md:h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-balance">
          <span className="text-primary">Smart</span>Demand
          <span className="sr-only">SmartDemand - AI-Driven Material Forecasting System</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:flex gap-6 text-sm">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}