import * as React from "react"
import { ArrowDownRightIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"
import { cn } from "../../lib/utils"

type StatTrend = {
  /** Texto de la variación, p. ej. «+12 %». */
  value: React.ReactNode
  /** Sentido de la variación (define el ícono). */
  direction: "up" | "down" | "flat"
  /**
   * Si la variación es buena o mala (define el color). Por defecto, subir es bueno;
   * pasa `false` en métricas donde subir es malo (rechazos, tiempo de espera…).
   */
  positive?: boolean
  /** Texto accesible; por defecto «Sube», «Baja» o «Sin cambios». */
  label?: string
}

const TREND_ICONS = { up: ArrowUpRightIcon, down: ArrowDownRightIcon, flat: ArrowRightIcon }
const TREND_LABELS = { up: "Sube", down: "Baja", flat: "Sin cambios" }

/** KPI con etiqueta en mayúsculas, valor en Geist Mono, tendencia opcional y nota secundaria. */
function StatCard({
  className,
  label,
  value,
  sub,
  icon,
  trend,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value: React.ReactNode
  sub?: React.ReactNode
  icon?: React.ReactNode
  trend?: StatTrend
}) {
  const TrendIcon = trend ? TREND_ICONS[trend.direction] : null
  const good = trend ? (trend.positive ?? trend.direction !== "down") : true

  return (
    <div
      data-slot="stat-card"
      className={cn("rounded-xl border bg-card p-[18px] text-card-foreground", className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="text-[11.5px] font-medium tracking-[0.04em] text-subtle-foreground uppercase">
          {label}
        </div>
        {icon && <div className="text-subtle-foreground [&_svg]:size-4">{icon}</div>}
      </div>
      <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <div className="tabular text-2xl font-semibold">{value}</div>
        {trend && TrendIcon && (
          <span
            data-slot="stat-trend"
            data-direction={trend.direction}
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-1.5 py-px tabular text-[11px] font-medium [&_svg]:size-3",
              trend.direction === "flat"
                ? "bg-secondary text-muted-foreground"
                : good
                  ? "bg-success-subtle text-success"
                  : "bg-brand-subtle text-brand-foreground"
            )}
          >
            <TrendIcon aria-hidden />
            <span className="sr-only">{trend.label ?? TREND_LABELS[trend.direction]}: </span>
            {trend.value}
          </span>
        )}
      </div>
      {sub && <div className="mt-1 text-[11.5px] text-subtle-foreground">{sub}</div>}
    </div>
  )
}

function StatGrid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-grid"
      className={cn("grid grid-cols-2 gap-3.5 lg:grid-cols-4", className)}
      {...props}
    />
  )
}

export { StatCard, StatGrid, type StatTrend }
