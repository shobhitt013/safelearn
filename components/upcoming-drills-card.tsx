import { CalendarDays } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function UpcomingDrillsCard() {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex-row items-center gap-3">
        <CalendarDays className="h-5 w-5 text-blue-600" />
        <CardTitle>Upcoming Drills</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <svg width="48" height="48" viewBox="0 0 24 24" aria-hidden="true" className="text-muted-foreground/60">
          <path d="M4 12c3-5 13-5 16 0" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
        <p className="mt-4 text-muted-foreground">No upcoming drills scheduled</p>
      </CardContent>
    </Card>
  )
}
