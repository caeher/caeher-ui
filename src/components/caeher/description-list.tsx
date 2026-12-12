import * as React from "react"
import { cn } from "../../lib/utils"

type DescriptionListItem = {
  term: React.ReactNode
  description: React.ReactNode
  /** Ocupa toda la fila de la rejilla. */
  span?: boolean
}

/**
 * Ficha de datos clave–valor (expediente, perfil de estudiante, organización).
 * Usa `<dl>` semántico; `columns` reparte los pares en una rejilla responsive.
 */
function DescriptionList({
  className,
  items,
  columns = 2,
  children,
  ...props
}: React.ComponentProps<"dl"> & { items?: DescriptionListItem[]; columns?: 1 | 2 | 3 }) {
  return (
    <dl
      data-slot="description-list"
      data-columns={columns}
      className={cn(
        "grid gap-x-6 gap-y-4",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
      {...props}
    >
      {items?.map((item, i) => (
        <DescriptionItem key={i} term={item.term} span={item.span}>
          {item.description}
        </DescriptionItem>
      ))}
      {children}
    </dl>
  )
}

/** Par término–descripción para componer a mano dentro de `DescriptionList`. */
function DescriptionItem({
  className,
  term,
  span,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { term: React.ReactNode; span?: boolean }) {
  return (
    <div data-slot="description-item" className={cn("min-w-0", span && "sm:col-span-full", className)} {...props}>
      <dt className="text-[11.5px] font-medium tracking-[0.04em] text-subtle-foreground uppercase">{term}</dt>
      <dd className="mt-1 text-[13px] break-words text-foreground">{children}</dd>
    </div>
  )
}

export { DescriptionList, DescriptionItem, type DescriptionListItem }
