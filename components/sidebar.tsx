"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Shield, LayoutDashboard, BookOpen, AlertTriangle } from "lucide-react"

function NavItem({
  icon: Icon,
  label,
  href,
  active = false,
}: {
  icon: any
  label: string
  href: string
  active?: boolean
}) {
  const pathname = usePathname()
  const isActive = active || (href !== "#" && (pathname === href || pathname.startsWith(`${href}/`)))
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition ${
        isActive ? "bg-blue-50 text-blue-700" : "text-muted-foreground hover:bg-muted hover:text-foreground"
      }`}
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </Link>
  )
}

export function Sidebar() {
  return (
    <div className="sticky top-16 flex h:[calc(100vh-4rem)] flex-col justify-between border-r bg-background px-4 py-6">
      <div>
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">SafeLearn</div>
            <div className="text-xs text-muted-foreground">Disaster Preparedness</div>
          </div>
        </div>

        <div className="px-2">
          <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Navigation</div>
          <nav className="flex flex-col gap-1">
            <NavItem icon={LayoutDashboard} label="Dashboard" href="/" />
            <NavItem icon={BookOpen} label="Learning Modules" href="/modules" />
            <NavItem icon={AlertTriangle} label="Emergency Alerts" href="#" />
            <NavItem icon={Shield} label="Drills" href="#" />
          </nav>
        </div>

        <div className="mt-6 px-2">
          <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Quick Stats</div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center justify-between text-muted-foreground">
              <span>Points</span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">0</span>
            </li>
            <li className="flex items-center justify-between text-muted-foreground">
              <span>Badges</span>
              <span className="rounded-full bg-blue-100 px-2 py-0.5 text-blue-700">0</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-3 rounded-xl border bg-card p-3 shadow-sm">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-muted font-semibold text-foreground/80">A</div>
        <div>
          <div className="text-sm font-medium">Aastha salar</div>
          <div className="text-xs text-muted-foreground">SafeLearn User</div>
        </div>
      </div>
    </div>
  )
}
