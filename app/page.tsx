import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { MetricCards } from "@/components/metric-cards"
import { UpcomingDrillsCard } from "@/components/upcoming-drills-card"
import { QuickActions } from "@/components/quick-actions"
import { ModulesSection } from "@/components/modules-section"
import Link from "next/link"

export default function Page() {
  return (
    <div className="min-h-screen bg-muted/40">
      <DashboardHeader />
      <div className="mx-auto flex w-full max-w-7xl">
        <aside className="hidden w-72 shrink-0 lg:block">
          <Sidebar />
        </aside>

        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <section className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-pretty text-4xl md:text-5xl font-semibold tracking-tight">Good morning, Aastha!</h1>
              <p className="mt-2 max-w-xl text-muted-foreground">
                Stay prepared, stay safe. Let's continue your safety journey.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/modules"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-white shadow-sm transition hover:bg-blue-700"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M8 5v14l11-7-11-7z" fill="currentColor" />
                </svg>
                Continue Learning
              </Link>
            </div>
          </section>

          <MetricCards />

          <div className="mt-8">
            <ModulesSection />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6">
            <UpcomingDrillsCard />
            <QuickActions />
          </div>
        </main>
      </div>
    </div>
  )
}
