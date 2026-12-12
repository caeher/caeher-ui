import * as React from "react"
import { cn } from "../../lib/utils"

/** Anillo de progreso con porcentaje en Geist Mono (p. ej. horas de servicio social). */
function ProgressRing({
  className,
  value,
  max = 100,
  size = 180,
  thickness = 12,
  label,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  value: number
  max?: number
  size?: number
  thickness?: number
  label?: React.ReactNode
}) {
  const pct = Math.max(0, Math.min(1, value / max))
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  return (
    <div
      data-slot="progress-ring"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("relative shrink-0", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={thickness}
          className="stroke-current opacity-12"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="stroke-primary transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        {children ?? (
          <div>
            {/* 38 px en el tamaño por defecto (180) */}
            <div className="tabular leading-none font-semibold" style={{ fontSize: Math.min(38, size * 0.24) }}>
              {Math.round(pct * 100)}%
            </div>
            {label && <div className="mt-1.5 text-eyebrow">{label}</div>}
          </div>
        )}
      </div>
    </div>
  )
}

export { ProgressRing }
