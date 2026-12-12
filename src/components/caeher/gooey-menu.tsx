import * as React from "react"
import { PlusIcon } from "lucide-react"

import { useControllableState } from "../../hooks/use-controllable-state"
import { cn } from "../../lib/utils"

type GooeyMenuItem = {
  /** Nombre accesible de la acción. */
  label: string
  icon: React.ReactNode
  onSelect?: () => void
  /** Si se define, la acción es un enlace. */
  href?: string
}

type GooeyMenuDirection = "up" | "down" | "left" | "right"

const VECTOR: Record<GooeyMenuDirection, readonly [number, number]> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }

type GooeyMenuProps = Omit<React.ComponentProps<"div">, "children"> & {
  items: GooeyMenuItem[]
  /** Nombre accesible del botón principal. */
  label?: string
  /** Ícono del botón principal; gira 45° al abrir. */
  icon?: React.ReactNode
  direction?: GooeyMenuDirection
  /** Separación entre centros en px. */
  distance?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

const BLOB = "absolute inset-0 size-12 rounded-full"
const FOCUS = "outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"

/** Botón flotante cuyas acciones se separan como gotas. */
function GooeyMenu({
  items,
  label = "Acciones",
  icon = <PlusIcon />,
  direction = "up",
  distance = 60,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
  onKeyDown,
  ...props
}: GooeyMenuProps) {
  const [open, setOpen] = useControllableState(openProp, defaultOpen, onOpenChange)
  const id = React.useId().replace(/[^\w-]/g, "")
  const trigger = React.useRef<HTMLButtonElement>(null)
  const [dx, dy] = VECTOR[direction]
  const place = (i: number): React.CSSProperties => ({
    translate: open ? `${dx * distance * (i + 1)}px ${dy * distance * (i + 1)}px` : "0 0",
    transition: `translate 450ms cubic-bezier(0.34, 1.4, 0.64, 1) ${open ? i * 30 : 0}ms, opacity 200ms`,
  })

  return (
    <div
      data-slot="gooey-menu"
      data-state={open ? "open" : "closed"}
      className={cn("relative size-12", className)}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (e.key !== "Escape" || !open) return
        setOpen(false)
        trigger.current?.focus()
      }}
      {...props}
    >
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id={`gooey-${id}`} x="-1000%" y="-1000%" width="2100%" height="2100%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur" />
          <feColorMatrix in="blur" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" />
        </filter>
      </svg>
      {/* Las gotas van aparte: el filtro deformaría los íconos */}
      <div aria-hidden className="absolute inset-0" style={{ filter: `url(#gooey-${id})` }}>
        {items.map((_, i) => <span key={i} className={cn(BLOB, "scale-90 bg-primary")} style={place(i)} />)}
        <span className={cn(BLOB, "bg-primary")} />
      </div>
      <ul id={`menu-${id}`} inert={!open} className="absolute inset-0 m-0 list-none p-0">
        {items.map((item, i) => {
          const action = {
            "aria-label": item.label,
            title: item.label,
            onClick: () => {
              item.onSelect?.()
              setOpen(false)
              trigger.current?.focus()
            },
            className: cn("grid size-12 cursor-pointer place-items-center rounded-full text-primary-foreground [&_svg]:size-5", FOCUS),
          }
          return (
            <li key={i} className={cn("absolute inset-0", !open && "opacity-0")} style={place(i)}>
              {item.href ? <a href={item.href} {...action}>{item.icon}</a> : <button type="button" {...action}>{item.icon}</button>}
            </li>
          )
        })}
      </ul>
      <button
        ref={trigger}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={`menu-${id}`}
        onClick={() => setOpen(!open)}
        className={cn("absolute inset-0 grid size-12 cursor-pointer place-items-center rounded-full text-primary-foreground [&_svg]:size-5 [&_svg]:transition-transform [&_svg]:duration-300", open && "[&_svg]:rotate-45", FOCUS)}
      >
        {icon}
      </button>
    </div>
  )
}

export { GooeyMenu }
export type { GooeyMenuDirection, GooeyMenuItem, GooeyMenuProps }
