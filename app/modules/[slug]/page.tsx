import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { modules } from "@/lib/modules"

export default function ModuleDetailsPage({ params }: { params: { slug: string } }) {
  const mod = modules.find((m) => m.slug === params.slug)
  if (!mod) return notFound()

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 md:px-6">
      <nav className="mb-4 text-sm">
        <Link href="/modules" className="text-blue-600 underline underline-offset-4">
          Modules
        </Link>
        <span className="text-muted-foreground"> {" / "} </span>
        <span className="text-muted-foreground">{mod.title}</span>
      </nav>

      <header className="mb-6">
        <h1 className="text-pretty text-2xl font-semibold tracking-tight md:text-3xl">{mod.title}</h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{mod.description}</p>
        <div className="mt-3 inline-flex items-center gap-3 text-xs">
          <span className="rounded-md bg-muted px-2 py-1">{mod.level}</span>
          <span className="text-muted-foreground">~{mod.readTime}</span>
        </div>
      </header>

      <section id="resources" className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="rounded-xl">
          <CardHeader>
            <CardTitle className="text-base">Reading Materials</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mod.resources
              .filter((r) => r.type === "reading")
              .map((r) => (
                <div key={r.title} className="flex items-center justify-between gap-4 rounded-lg border px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{r.title}</p>
                    <p className="text-xs text-muted-foreground">{r.duration}</p>
                  </div>
                  <Link href={r.url} className="rounded-md bg-blue-600 px-3 py-2 text-xs text-white hover:bg-blue-700">
                    Read
                  </Link>
                </div>
              ))}
          </CardContent>
        </Card>

        <Card className="rounded-xl">
          <CardHeader>
            <CardTitle className="text-base">Videos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mod.resources
              .filter((r) => r.type === "video")
              .map((r) => (
                <div key={r.title} className="flex items-center justify-between gap-4 rounded-lg border px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{r.title}</p>
                    <p className="text-xs text-muted-foreground">{r.duration}</p>
                  </div>
                  <Link href={r.url} className="rounded-md border px-3 py-2 text-xs hover:bg-muted">
                    Watch
                  </Link>
                </div>
              ))}
          </CardContent>
        </Card>

        <Card className="rounded-xl md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {mod.checklist.map((c) => (
                <li key={c.id} className="flex items-start gap-3 rounded-lg border px-3 py-2">
                  <input
                    aria-label={c.text}
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-muted-foreground/30"
                  />
                  <span className="text-sm">{c.text}</span>
                </li>
              ))}
            </ul>

            <Separator className="my-6" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Ready to test your knowledge? This module has {mod.stats.quizQuestions} quick questions.
              </p>
              <Link
                href="#"
                className="rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
              >
                Start Quiz
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="mt-10 flex items-center justify-between">
        <Link href="/modules" className="rounded-md border px-3 py-2 text-sm hover:bg-muted">
          Back to Modules
        </Link>
        <Link href="/" className="rounded-md bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700">
          Return to Dashboard
        </Link>
      </footer>
    </main>
  )
}
