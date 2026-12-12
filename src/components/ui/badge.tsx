import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-md border border-transparent px-[7px] py-[3px] text-xs leading-4 whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-tag text-tag-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border-input bg-transparent text-muted-foreground",
        solid: "bg-primary font-medium text-primary-foreground",
        /** Acento dorado: úsalo en una sola etiqueta por zona. */
        gold: "border-ring bg-transparent text-ring",
        /** Para nombres de paquete, p. ej. `@caeher/ui`. */
        pill: "rounded-full border-[#4c4c40] bg-transparent px-2 py-1 font-mono text-[11px] text-tag-foreground",
        mono: "bg-tag font-mono text-[11px] text-tag-foreground",
        destructive: "bg-destructive text-white",
        ghost: "text-muted-foreground",
        link: "text-primary underline-offset-4",
        /** Tonos de estado (aprobado, pendiente, en revisión, rechazado…). */
        success: "bg-success-subtle text-success",
        warning: "bg-warning-subtle text-warning",
        info: "bg-info-subtle text-info",
        brand: "bg-brand-subtle text-brand-foreground",
      },
      size: {
        default: "",
        sm: "px-1.5 py-px text-[11px] [&>svg]:size-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
