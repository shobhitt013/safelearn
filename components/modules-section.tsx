"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const modules = [
  {
    id: "earthquake",
    title: "Earthquake Safety",
    desc: "Drop, Cover, and Hold On basics.",
    color: "from-blue-600 to-blue-500",
    progress: 0,
    badge: "Beginner",
  },
  {
    id: "fire",
    title: "Fire Safety",
    desc: "Prevent, detect, and escape safely.",
    color: "from-emerald-600 to-emerald-500",
    progress: 0,
    badge: "Locked",
  },
  {
    id: "flood",
    title: "Flood Preparedness",
    desc: "Stay informed and act early.",
    color: "from-orange-600 to-orange-500",
    progress: 0,
    badge: "Locked",
  },
]

export function ModulesSection() {
  return (
    <section aria-labelledby="modules-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 id="modules-heading" className="text-2xl font-semibold tracking-tight text-balance">
          Learning Modules
        </h2>
        <Link href="/modules" className="text-blue-600 hover:text-blue-700 font-medium" aria-label="View all modules">
          View all
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {modules.map((m) => (
          <Link key={m.id} href={`/modules/${m.id}`} className="group">
            <Card className="transition hover:shadow-md">
              <CardHeader className="pb-2">
                <div
                  className={cn(
                    "inline-flex items-center rounded-md bg-gradient-to-r px-2 py-1 text-xs font-medium text-white",
                    m.color,
                  )}
                >
                  <span className="sr-only">Module level</span>
                  {m.title.split(" ")[0]}
                </div>
                <CardTitle className="mt-2 text-xl">{m.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <p>{m.desc}</p>

                {/* progress */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span>{m.progress}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-muted">
                    <div
                      className={cn("h-2 rounded-full bg-blue-600 transition-all", m.progress === 0 && "w-2")}
                      style={{ width: m.progress ? `${m.progress}%` : undefined }}
                    />
                  </div>
                </div>

                <div className="mt-4 inline-flex items-center rounded-full border px-2.5 py-1 text-xs">
                  <svg width="14" height="14" viewBox="0 0 24 24" className="mr-1.5 text-blue-600" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 2l2.39 4.84 5.34.78-3.86 3.76.91 5.32L12 14.77 6.22 16.7l.91-5.32L3.27 7.62l5.34-.78L12 2z"
                    />
                  </svg>
                  {m.badge}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}
