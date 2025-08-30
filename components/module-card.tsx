import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Module } from "@/lib/modules"

export function ModuleCard({ mod }: { mod: Module }) {
  return (
    <Card className="rounded-xl transition hover:shadow-md">
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{mod.title}</CardTitle>
          <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">{mod.level}</span>
        </div>
        <p className="text-sm text-muted-foreground">{mod.description}</p>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-blue-600">{mod.stats.readings} readings</span>
          <span className="text-emerald-600">{mod.stats.videos} videos</span>
          <span className="text-amber-600">{mod.stats.checklist} checklist</span>
          <span className="text-slate-600">{mod.stats.quizQuestions} quiz Qs</span>
          <span className="ml-auto text-muted-foreground">~{mod.readTime}</span>
        </div>

        {/* progress */}
        <div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>{mod.progress}%</span>
          </div>
          <div className="mt-1 h-2 w-full rounded-full bg-muted">
            <div className="h-2 rounded-full bg-blue-600" style={{ width: `${Math.max(4, mod.progress)}%` }} />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <Link
            href={`/modules/${mod.slug}`}
            className="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
          >
            Start Reading
          </Link>
          <Link
            href={`/modules/${mod.slug}#resources`}
            className="inline-flex items-center rounded-md border px-3 py-2 text-xs font-medium hover:bg-muted"
          >
            View Resources
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
