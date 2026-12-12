import * as React from "react"
import { FileTextIcon } from "lucide-react"
import { cn } from "../../lib/utils"

/** Fila de documento adjunto (oficialización, cierre, constancias). */
function DocRow({
  className,
  name,
  meta,
  icon,
  actions,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  name: React.ReactNode
  meta?: React.ReactNode
  icon?: React.ReactNode
  actions?: React.ReactNode
}) {
  return (
    <div
      data-slot="doc-row"
      className={cn(
        "flex items-center gap-3 rounded-md border bg-background px-3.5 py-3",
        className
      )}
      {...props}
    >
      <span className="shrink-0 text-brand-foreground [&_svg]:size-[18px]">
        {icon ?? <FileTextIcon />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px]">{name}</div>
        {meta && <div className="text-[11px] text-subtle-foreground">{meta}</div>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-1.5">{actions}</div>}
    </div>
  )
}

function DocList({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="doc-list" className={cn("flex flex-col gap-2", className)} {...props} />
}

export { DocRow, DocList }
