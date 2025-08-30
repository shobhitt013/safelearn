import type React from "react"
import { BookOpenCheck, Trophy, Award, ShieldCheck } from "lucide-react"

function StatCard({
  title,
  icon,
  value,
  subtitle,
  gradient,
  emphasize = false,
}: {
  title: string
  icon: React.ReactNode
  value: string
  subtitle: string
  gradient: "blue" | "green" | "orange" | "blueAlt"
  emphasize?: boolean
}) {
  const base =
    gradient === "green"
      ? "from-emerald-600 to-teal-600"
      : gradient === "orange"
        ? "from-orange-500 to-amber-600"
        : gradient === "blueAlt"
          ? "from-sky-600 to-indigo-600"
          : "from-blue-600 to-indigo-600"

  return (
    <div className={`rounded-xl bg-gradient-to-br ${base} text-white shadow-lg`}>
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm/5 font-medium opacity-90">{title}</div>
          <div className="opacity-90">{icon}</div>
        </div>
        <div className={`${emphasize ? "text-3xl md:text-4xl" : "text-3xl"} font-semibold`}>{value}</div>
        <div className="mt-1 text-xs/5 opacity-90">{subtitle}</div>
      </div>
    </div>
  )
}

export function MetricCards() {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Learning Progress"
        icon={<BookOpenCheck className="h-5 w-5" />}
        value="0%"
        subtitle="0 of 1 modules completed"
        gradient="blueAlt"
      />
      <StatCard
        title="Points Earned"
        icon={<Trophy className="h-5 w-5" />}
        value="0"
        subtitle="Keep learning to earn more!"
        gradient="green"
      />
      <StatCard
        title="Badges Earned"
        icon={<Award className="h-5 w-5" />}
        value="0"
        subtitle="Achievement unlocked!"
        gradient="blue"
      />
      <StatCard
        title="Safety Level"
        icon={<ShieldCheck className="h-5 w-5" />}
        value="Beginner"
        subtitle="Based on your progress"
        gradient="orange"
        emphasize
      />
    </section>
  )
}
