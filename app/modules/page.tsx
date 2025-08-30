import Link from "next/link"
import { modules } from "@/lib/modules"
import { ModuleCard } from "@/components/module-card"

export default function ModulesPage() {
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6 lg:px-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Learning Modules</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Explore preparedness topics and continue your learning journey.
            </p>
          </div>
          <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium">
            Back to Dashboard
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <ModuleCard key={m.slug} mod={m} />
          ))}
        </div>
      </div>
    </div>
  )
}
