import * as React from "react"

import { cn } from "../../lib/utils"

type TypesetProps = React.ComponentProps<"div"> & {
  /** Tamaño base del texto, p. ej. `"17px"`. Por defecto hereda el del contenedor. */
  size?: string
  /** Interlineado. */
  leading?: number
  /** Espacio entre bloques, p. ej. `"1.5em"`. */
  flow?: string
}

/** Da estilo al HTML que contiene (artículos, CMS, Markdown). Equivale a la clase `typeset`. */
function Typeset({ size, leading, flow, className, style, ...props }: TypesetProps) {
  return (
    <div
      data-slot="typeset"
      className={cn("typeset", className)}
      style={
        {
          ...(size !== undefined && { "--typeset-size": size }),
          ...(leading !== undefined && { "--typeset-leading": leading }),
          ...(flow !== undefined && { "--typeset-flow": flow }),
          ...style,
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Typeset }
export type { TypesetProps }
