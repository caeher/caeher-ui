import * as React from "react"
import { Calendar } from "@caeher/ui"

export default function CalendarSingle() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-lg border border-border-card" />
}
