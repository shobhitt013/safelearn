import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TriangleAlert, PlayCircle, LineChart, Shield, BookOpen, Bell } from "lucide-react"

function ActionRow({
  icon: Icon,
  label,
  ring,
}: {
  icon: any
  label: string
  ring: "red" | "blue" | "green" | "orange"
}) {
  const ringClass =
    ring === "red"
      ? "ring-red-200 hover:bg-red-50"
      : ring === "blue"
        ? "ring-blue-200 hover:bg-blue-50"
        : ring === "green"
          ? "ring-emerald-200 hover:bg-emerald-50"
          : "ring-orange-200 hover:bg-orange-50"

  const iconClass =
    ring === "red"
      ? "text-red-600"
      : ring === "blue"
        ? "text-blue-600"
        : ring === "green"
          ? "text-emerald-600"
          : "text-orange-600"

  return (
    <a href="#" className={`flex items-center gap-3 rounded-lg ring-1 ${ringClass} px-4 py-3 transition`}>
      <Icon className={`h-5 w-5 ${iconClass}`} />
      <span className="text-sm">{label}</span>
    </a>
  )
}

export function QuickActions() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <ActionRow icon={TriangleAlert} label="Emergency Toolkit" ring="red" />
        <ActionRow icon={PlayCircle} label="Start Learning" ring="blue" />
        <ActionRow icon={LineChart} label="View Progress" ring="green" />
        <ActionRow icon={Shield} label="Practice Drills" ring="orange" />
        <ActionRow icon={BookOpen} label="Browse Modules" ring="blue" />
        <ActionRow icon={Bell} label="Manage Alerts" ring="orange" />
      </CardContent>
    </Card>
  )
}
