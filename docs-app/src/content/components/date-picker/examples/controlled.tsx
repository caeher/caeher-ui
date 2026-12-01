import * as React from "react"
import { DatePicker } from "@caeher/ui"

export default function DatePickerControlled() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <div className="grid justify-items-center gap-2">
      <DatePicker value={date} onChange={setDate} />
      <p className="font-mono text-xs text-text-dim">{date ? date.toISOString().slice(0, 10) : "sin fecha"}</p>
    </div>
  )
}
