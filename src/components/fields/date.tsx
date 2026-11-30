import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import type { DateRange } from "react-day-picker"

import { useControllableState } from "../../hooks/use-controllable-state"
import { cn } from "../../lib/utils"
import { DatePicker } from "../caeher/date-picker"
import { Button } from "../ui/button"
import { Calendar } from "../ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"
import { FieldFrame, splitField, useFieldControl, type FieldBaseProps } from "./frame"

type DateFieldProps = FieldBaseProps & {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  /** Nombre para formularios nativos (se envía `yyyy-MM-dd`). */
  name?: string
  className?: string
}

/** Campo de fecha con calendario. */
function DateField(props: DateFieldProps) {
  const [base, { value, defaultValue, onValueChange, placeholder, name, className }] = splitField(props)
  const f = useFieldControl(base)
  const [date, setDate] = useControllableState<Date | undefined>(value, defaultValue, onValueChange)
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <DatePicker {...f.control} value={date} onChange={setDate} placeholder={placeholder} disabled={base.disabled} className={cn("w-full aria-invalid:border-destructive", className)} />
      {name && <input type="hidden" name={name} value={date ? format(date, "yyyy-MM-dd") : ""} />}
    </FieldFrame>
  )
}

type DateRangeFieldProps = FieldBaseProps & {
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
  placeholder?: string
  numberOfMonths?: number
  nameFrom?: string
  nameTo?: string
  className?: string
}

/** Campo de rango de fechas. */
function DateRangeField(props: DateRangeFieldProps) {
  const [base, { value, defaultValue, onValueChange, placeholder = "Elige un rango", numberOfMonths = 2, nameFrom, nameTo, className }] = splitField(props)
  const f = useFieldControl(base)
  const [range, setRange] = useControllableState<DateRange | undefined>(value, defaultValue, onValueChange)
  const fmt = (d: Date) => format(d, "d MMM yyyy", { locale: es })
  const text = range?.from ? (range.to ? `${fmt(range.from)} – ${fmt(range.to)}` : fmt(range.from)) : placeholder
  return (
    <FieldFrame {...f.frame} labelFor={f.id}>
      <Popover>
        <PopoverTrigger asChild>
          <Button {...f.control} type="button" variant="outline" disabled={base.disabled} data-empty={!range?.from} className={cn("w-full justify-start font-normal data-[empty=true]:text-text-dim aria-invalid:border-destructive", className)}>
            <CalendarIcon />
            {text}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar mode="range" numberOfMonths={numberOfMonths} selected={range} onSelect={setRange} />
        </PopoverContent>
      </Popover>
      {nameFrom && <input type="hidden" name={nameFrom} value={range?.from ? format(range.from, "yyyy-MM-dd") : ""} />}
      {nameTo && <input type="hidden" name={nameTo} value={range?.to ? format(range.to, "yyyy-MM-dd") : ""} />}
    </FieldFrame>
  )
}

export { DateField, DateRangeField }
export type { DateFieldProps, DateRangeFieldProps }
