export default function Footer() {
  return (
    <footer className="mt-10 border-t border-border">
      <div className="container mx-auto px-4 py-6 text-sm text-muted-foreground flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <span className="font-semibold">POWERGRID</span>
          <span aria-hidden="true">•</span>
          <span>Contact: info@powergrid.example</span>
        </div>
        <p>© {new Date().getFullYear()} POWERGRID. All rights reserved.</p>
      </div>
    </footer>
  )
}
