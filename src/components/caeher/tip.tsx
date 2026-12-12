import * as React from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"

import { cn } from "../../lib/utils"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

type TipProps = Omit<React.ComponentProps<typeof TooltipContent>, "content" | "children" | "align" | "alignOffset"> & {
  /** Texto o contenido de la ayuda. Sin contenido, solo se muestra el hijo. */
  content: React.ReactNode
  /** Elemento enfocable que la dispara. */
  children: React.ReactElement
  /** Milisegundos antes de aparecer. */
  delay?: number
  /** Sigue al cursor en horizontal (con `side` arriba o abajo) o en vertical. */
  followCursor?: boolean
  /** `light` usa la superficie de los popovers. */
  tone?: "dark" | "light"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

/** Tooltip en una línea: envuelve un elemento y pasa `content`. No necesita `TooltipProvider`. */
function Tip({
  content,
  children,
  delay = 200,
  followCursor = false,
  tone = "dark",
  side = "top",
  sideOffset = 6,
  open,
  defaultOpen,
  onOpenChange,
  className,
  ...props
}: TipProps) {
  const bubble = React.useRef<HTMLDivElement>(null)
  const [offset, setOffset] = React.useState<number>()
  if (content === undefined || content === null || content === "") return children

  const vertical = side === "left" || side === "right"
  const follow = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return
    const box = e.currentTarget.getBoundingClientRect()
    const size = (vertical ? bubble.current?.offsetHeight : bubble.current?.offsetWidth) ?? 0
    setOffset((vertical ? e.clientY - box.top : e.clientX - box.left) - size / 2)
  }

  return (
    <TooltipPrimitive.Provider delayDuration={delay}>
      <Tooltip open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <TooltipTrigger
          asChild
          onPointerMove={followCursor ? follow : undefined}
          onPointerLeave={followCursor ? () => setOffset(undefined) : undefined}
        >
          {children}
        </TooltipTrigger>
        <TooltipContent
          ref={bubble}
          side={side}
          sideOffset={sideOffset}
          // Radix solo aplica `alignOffset` con `start` o `end`
          align={followCursor && offset !== undefined ? "start" : "center"}
          alignOffset={offset ?? 0}
          className={cn(
            "max-w-xs",
            tone === "light" && "border border-border bg-popover text-popover-foreground shadow-md [&>span>svg]:hidden",
            className
          )}
          {...props}
        >
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipPrimitive.Provider>
  )
}

export { Tip }
export type { TipProps }
