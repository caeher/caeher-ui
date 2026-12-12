import * as React from "react"
import { cn } from "../../lib/utils"
import { ICON_SET } from "./icon-set"

/* ───────── Icon: set base de Caeher + íconos propios ───────── */

/** Trazos SVG en grilla 24, o trazos con grosor propio. */
type IconPaths = string[] | { d: string[]; stroke: number }

/** Props que recibe un componente registrado como ícono (compatible con lucide-react). */
type IconComponentProps = Omit<React.SVGProps<SVGSVGElement>, "ref" | "size" | "strokeWidth"> & {
  size?: number | string
  strokeWidth?: number | string
}

type IconComponent = React.ComponentType<IconComponentProps>

/** Un ícono: trazos SVG o un componente (p. ej. uno de lucide-react). */
type IconDefinition = IconPaths | IconComponent

const ICON_NAMES = Object.keys(ICON_SET)

const IconContext = React.createContext<Record<string, IconDefinition>>({})

/**
 * Registra íconos propios para todos los `<Icon name>` descendientes.
 * Los nombres nuevos se suman al set base; los repetidos lo sobrescriben.
 * Pasa una referencia estable (módulo o `useMemo`) en `icons`.
 */
function IconProvider({
  icons,
  children,
}: {
  icons: Record<string, IconDefinition>
  children: React.ReactNode
}) {
  const parent = React.useContext(IconContext)
  const value = React.useMemo(() => ({ ...parent, ...icons }), [parent, icons])
  return <IconContext.Provider value={value}>{children}</IconContext.Provider>
}

/** Nombres disponibles aquí: el set base más los registrados con `IconProvider`. */
function useIconNames(): string[] {
  const custom = React.useContext(IconContext)
  return React.useMemo(() => Array.from(new Set([...ICON_NAMES, ...Object.keys(custom)])), [custom])
}

function isPaths(def: IconDefinition): def is IconPaths {
  return Array.isArray(def) || (typeof def === "object" && def !== null && "d" in def)
}

/**
 * Ícono de línea (grilla 24, trazo 1.6, currentColor). Resuelve `name` contra
 * `IconProvider` y luego contra el set base; `icon` lo usa directamente.
 */
function Icon({
  name,
  icon,
  size = 18,
  stroke,
  className,
  ...props
}: Omit<React.SVGProps<SVGSVGElement>, "name" | "stroke"> & {
  /** Nombre en `ICON_NAMES` o registrado con `IconProvider`. */
  name?: string
  /** Definición directa; tiene prioridad sobre `name`. */
  icon?: IconDefinition
  size?: number
  stroke?: number
}) {
  const custom = React.useContext(IconContext)
  const def: IconDefinition | undefined = icon ?? (name != null ? (custom[name] ?? ICON_SET[name]) : undefined)
  if (!def) return null

  const labelled = props["aria-label"] != null
  const a11y = {
    "aria-hidden": labelled ? undefined : (true as const),
    role: labelled ? "img" : undefined,
  }

  if (!isPaths(def)) {
    const Component = def
    return (
      <Component
        data-slot="icon"
        size={size}
        strokeWidth={stroke}
        className={cn("shrink-0", className)}
        {...a11y}
        {...props}
      />
    )
  }

  const paths = Array.isArray(def) ? def : def.d
  const sw = stroke ?? (Array.isArray(def) ? 1.6 : def.stroke)
  return (
    <svg
      data-slot="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("shrink-0", className)}
      {...a11y}
      {...props}
    >
      {paths.map((p, i) => (
        <path key={i} d={p} />
      ))}
    </svg>
  )
}
export { Icon, IconProvider, useIconNames, ICON_NAMES }
export type { IconDefinition, IconPaths, IconComponent, IconComponentProps }
