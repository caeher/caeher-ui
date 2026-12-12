import * as React from "react"
import { cn } from "../../lib/utils"

type TimelineTone = "default" | "brand" | "info" | "success" | "warning"

const DOT_TONES: Record<TimelineTone, string> = {
  default: "border-border-strong bg-card text-subtle-foreground",
  brand: "border-primary bg-brand-subtle text-brand-foreground",
  info: "border-info bg-info-subtle text-info",
  success: "border-success bg-success-subtle text-success",
  warning: "border-warning bg-warning-subtle text-warning",
}

/** Historial cronológico (movimientos de un expediente, bitácora de un proyecto…). */
function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="timeline" className={cn("relative flex flex-col", className)} {...props} />
}

/**
 * Entrada del historial. `icon` sustituye al punto; `time` se muestra a la derecha
 * del título (usa `<time dateTime>` para fechas legibles por máquina).
 */
function TimelineItem({
  className,
  title,
  time,
  icon,
  tone = "default",
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & {
  title: React.ReactNode
  time?: React.ReactNode
  icon?: React.ReactNode
  tone?: TimelineTone
}) {
  return (
    <li
      data-slot="timeline-item"
      data-tone={tone}
      className={cn("group/timeline relative flex gap-3 pb-5 last:pb-0", className)}
      {...props}
    >
      {/* Línea que une con la siguiente entrada */}
      <span
        aria-hidden
        className="absolute top-6 bottom-0 left-[11px] w-px bg-border group-last/timeline:hidden"
      />
      <span
        aria-hidden
        className={cn(
          "relative z-10 grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] [&_svg]:size-3",
          DOT_TONES[tone]
        )}
      >
        {icon ?? <span className="size-1.5 rounded-full bg-current" />}
      </span>
      <div className="min-w-0 flex-1 pt-0.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <div className="text-[13px] font-medium">{title}</div>
          {time && <div className="tabular text-[11.5px] text-subtle-foreground">{time}</div>}
        </div>
        {children && <div className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </li>
  )
}

export { Timeline, TimelineItem, type TimelineTone }
