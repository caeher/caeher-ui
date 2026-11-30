import * as React from "react"

import { cn } from "../../lib/utils"

type LogoProps = Omit<React.ComponentProps<"span">, "color"> & {
  /** `mark` (isotipo), `lockup` (isotipo + «caeher_») o `mono` (una sola tinta). */
  variant?: "mark" | "lockup" | "mono"
  /** Alto del isotipo en px. */
  size?: number
  /** Color del anillo y del texto. */
  ink?: string
  /** Color de la barra (el cursor del editor). */
  accent?: string
  /** El anillo se dibuja y la barra entra; al pasar el cursor la barra parpadea. */
  animated?: boolean
}

/** Isotipo Caeher: una «e» de anillo abierto cuya barra central es el cursor del editor. */
function Logo({
  variant = "mark",
  size = 32,
  ink = "var(--foreground)",
  accent = "var(--ring)",
  animated = false,
  className,
  style,
  ...props
}: LogoProps) {
  const gold = variant === "mono" ? ink : accent
  const mark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Caeher"
      className={cn("block flex-none", animated && "group/logo")}
    >
      <path
        d="M48 32A18 18 0 1 0 43.8 43.6"
        stroke={ink}
        strokeWidth={6}
        strokeLinecap="round"
        pathLength={1}
        className={cn(animated && "[stroke-dasharray:1] animate-[caeher-draw_900ms_var(--ease-out-caeher)_both]")}
      />
      <rect
        x={14}
        y={29}
        width={34}
        height={6}
        rx={1.5}
        fill={gold}
        style={{ transformOrigin: "14px 32px" }}
        className={cn(
          animated &&
            "animate-[caeher-bar-in_500ms_var(--ease-out-caeher)_700ms_both] group-hover/logo:animate-[caeher-blink_1.1s_steps(1)_infinite]"
        )}
      />
    </svg>
  )

  if (variant !== "lockup") {
    return (
      <span data-slot="logo" className={cn("inline-flex items-center leading-none text-foreground", className)} style={style} {...props}>
        {mark}
      </span>
    )
  }

  return (
    <span
      data-slot="logo"
      className={cn("inline-flex items-center leading-none text-foreground", className)}
      style={{ gap: Math.round(size * 0.3), ...style }}
      {...props}
    >
      {mark}
      <span className="font-mono font-bold tracking-[-0.06em]" style={{ fontSize: Math.round(size * 0.62), color: ink }}>
        caeher<i className="not-italic" style={{ color: gold }}>_</i>
      </span>
    </span>
  )
}

type WordmarkProps = React.ComponentProps<"a"> & {
  /** Texto junto a la marca. `false` lo oculta. */
  name?: string | false
  /** Usa el isotipo en lugar de «ce_». */
  logo?: boolean
}

/** Marca tipográfica «ce_» con el nombre. */
function Wordmark({ name = "Cristian Escalante", logo = false, href = "#", className, ...props }: WordmarkProps) {
  return (
    <a
      data-slot="wordmark"
      href={href}
      className={cn("inline-flex items-center gap-2.5 text-foreground no-underline", className)}
      {...props}
    >
      {logo ? <Logo size={28} /> : <b className="font-mono text-2xl/9 font-bold tracking-[-2px] text-[#d7d5c7]">ce_</b>}
      {name !== false && <span className="text-[15px]/[22.5px] font-semibold">{name}</span>}
    </a>
  )
}

export { Logo, Wordmark }
export type { LogoProps, WordmarkProps }
