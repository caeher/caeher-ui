import * as React from "react"
import { MinusIcon, PlusIcon, StarIcon } from "lucide-react"
import { cn } from "../../lib/utils"

/* ───────────── Precio ───────────── */

type PriceProps = React.ComponentProps<"span"> & {
  amount: number
  /** Precio anterior; se muestra tachado. */
  compareAt?: number
  currency?: string
  locale?: string
  size?: "sm" | "default" | "lg"
}

function formatMoney(amount: number, currency = "USD", locale = "es") {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(amount)
}

/** Importe con formato de moneda (cifras tabulares) y precio anterior opcional. */
function Price({ amount, compareAt, currency = "USD", locale = "es", size = "default", className, ...props }: PriceProps) {
  const onSale = compareAt !== undefined && compareAt > amount
  return (
    <span data-slot="price" data-sale={onSale || undefined} className={cn("inline-flex items-baseline gap-2", className)} {...props}>
      <span className={cn("tabular text-foreground", size === "sm" && "text-sm", size === "default" && "text-[15px]", size === "lg" && "text-2xl", onSale && "text-ring")}>
        {formatMoney(amount, currency, locale)}
      </span>
      {onSale && (
        <s className="tabular text-xs text-text-dim">
          <span className="sr-only">Antes </span>
          {formatMoney(compareAt, currency, locale)}
        </s>
      )}
    </span>
  )
}

/* ───────────── Valoración ───────────── */

/** Estrellas de valoración (solo lectura) con número de reseñas opcional. */
function RatingStars({ value, max = 5, count, className, ...props }: React.ComponentProps<"div"> & { value: number; max?: number; count?: number }) {
  return (
    <div data-slot="rating-stars" className={cn("flex items-center gap-1.5", className)} {...props}>
      <span role="img" aria-label={`${value} de ${max} estrellas`} className="flex gap-px">
        {Array.from({ length: max }, (_, index) => (
          <StarIcon key={index} aria-hidden className={cn("size-3.5", index < Math.round(value) ? "fill-ring text-ring" : "text-border-strong")} />
        ))}
      </span>
      {count !== undefined && <span className="tabular text-[11px] text-text-dim">({count})</span>}
    </div>
  )
}

/* ───────────── Cantidad ───────────── */

type QuantityStepperProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  /** Nombre del producto para las etiquetas accesibles. */
  label?: string
}

const stepButton =
  "grid size-9 place-items-center rounded-full text-text-soft transition-colors duration-150 outline-none hover:bg-secondary hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40"

/** Selector de cantidad con botones de restar y sumar. */
function QuantityStepper({ value, onChange, min = 1, max = 99, label = "producto", className, ...props }: QuantityStepperProps) {
  const set = (next: number) => onChange(Math.min(max, Math.max(min, next)))
  return (
    <div data-slot="quantity-stepper" className={cn("inline-flex h-9 items-center rounded-full border border-input bg-transparent", className)} {...props}>
      <button type="button" aria-label={`Quitar uno de ${label}`} disabled={value <= min} onClick={() => set(value - 1)} className={stepButton}>
        <MinusIcon aria-hidden className="size-3.5" />
      </button>
      <input
        aria-label={`Cantidad de ${label}`}
        inputMode="numeric"
        value={value}
        onChange={(event) => {
          const next = Number(event.target.value)
          if (!Number.isNaN(next)) set(next)
        }}
        className="tabular w-9 bg-transparent text-center text-sm outline-none"
      />
      <button type="button" aria-label={`Añadir uno de ${label}`} disabled={value >= max} onClick={() => set(value + 1)} className={stepButton}>
        <PlusIcon aria-hidden className="size-3.5" />
      </button>
    </div>
  )
}

/* ───────────── Producto ───────────── */

type Product = {
  id: string
  name: string
  href?: string
  /** Imagen; si falta, se muestra `placeholder` o un fondo neutro. */
  image?: string
  imageAlt?: string
  placeholder?: React.ReactNode
  price: number
  compareAt?: number
  /** Variante o color, en una línea bajo el nombre. */
  subtitle?: React.ReactNode
  rating?: number
  reviews?: number
  badge?: React.ReactNode
}

type ProductCardProps = Omit<React.ComponentProps<"article">, "children"> & {
  product: Product
  currency?: string
  locale?: string
  /** Botón o acción bajo el precio, p. ej. «Añadir al carrito». */
  action?: React.ReactNode
  /** Proporción de la imagen. */
  aspect?: "square" | "portrait"
}

/** Tarjeta de producto: imagen, nombre, valoración, precio y acción. */
function ProductCard({ product, currency, locale, action, aspect = "square", className, ...props }: ProductCardProps) {
  const name = product.href ? (
    <a href={product.href} className="no-underline after:absolute after:inset-0 hover:underline hover:underline-offset-4">
      {product.name}
    </a>
  ) : (
    product.name
  )
  return (
    <article data-slot="product-card" className={cn("group/product relative grid content-start gap-3", className)} {...props}>
      <div
        className={cn(
          "relative overflow-hidden rounded-lg border border-border-card bg-surface-editor transition-colors duration-200 group-hover/product:border-input",
          aspect === "square" ? "aspect-square" : "aspect-[3/4]"
        )}
      >
        {product.image ? (
          <img src={product.image} alt={product.imageAlt ?? ""} className="size-full object-cover transition-transform duration-300 group-hover/product:scale-[1.03]" />
        ) : (
          <div aria-hidden className="grid size-full place-items-center text-text-dim">
            {product.placeholder}
          </div>
        )}
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-md bg-background/85 px-[7px] py-[3px] font-mono text-[11px] text-tag-foreground backdrop-blur-sm">{product.badge}</span>
        )}
      </div>
      <div className="grid gap-1">
        <h3 className="text-sm text-foreground">{name}</h3>
        {product.subtitle && <p className="text-xs text-text-dim">{product.subtitle}</p>}
        {product.rating !== undefined && <RatingStars value={product.rating} count={product.reviews} />}
        <Price amount={product.price} compareAt={product.compareAt} currency={currency} locale={locale} />
      </div>
      {action && <div className="relative z-10">{action}</div>}
    </article>
  )
}

/** Rejilla adaptable de `ProductCard`. */
function ProductGrid({ columns = 4, className, ...props }: React.ComponentProps<"div"> & { columns?: 3 | 4 }) {
  return <div data-slot="product-grid" className={cn("@container grid grid-cols-2 gap-x-4 gap-y-8 @3xl:grid-cols-3", columns === 4 && "@5xl:grid-cols-4", className)} {...props} />
}

/* ───────────── Categoría ───────────── */

/** Mosaico de categoría con imagen de fondo y texto superpuesto. */
function CategoryTile({
  title,
  description,
  href,
  image,
  className,
  ...props
}: Omit<React.ComponentProps<"a">, "title"> & { title: React.ReactNode; description?: React.ReactNode; href: string; image?: string }) {
  return (
    <a
      data-slot="category-tile"
      href={href}
      className={cn(
        "group/category relative isolate flex min-h-56 items-end overflow-hidden rounded-lg border border-border-card bg-surface-editor p-5 no-underline transition-colors duration-200 outline-none hover:border-input focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className
      )}
      {...props}
    >
      {image && <img src={image} alt="" className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-300 group-hover/category:scale-[1.03]" />}
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <span className="relative flex w-full items-end justify-between gap-3">
        <span className="grid gap-0.5">
          <span className="text-xl tracking-[-0.4px] text-white">{title}</span>
          {description && <span className="text-sm text-white/75">{description}</span>}
        </span>
        <span aria-hidden className="text-white/60 transition-[transform,color] duration-200 group-hover/category:rotate-90 group-hover/category:text-white">
          +
        </span>
      </span>
    </a>
  )
}

/* ───────────── Carrito ───────────── */

type CartLineItemProps = Omit<React.ComponentProps<"li">, "onChange"> & {
  product: Pick<Product, "name" | "image" | "imageAlt" | "placeholder" | "price" | "subtitle" | "href">
  quantity: number
  onQuantityChange?: (quantity: number) => void
  onRemove?: () => void
  currency?: string
  locale?: string
}

/** Línea del carrito con imagen, cantidad editable, subtotal y botón de quitar. */
function CartLineItem({ product, quantity, onQuantityChange, onRemove, currency, locale, className, ...props }: CartLineItemProps) {
  return (
    <li data-slot="cart-line-item" className={cn("flex gap-4 py-5", className)} {...props}>
      <div className="size-20 shrink-0 overflow-hidden rounded-md border border-border-card bg-surface-editor">
        {product.image ? (
          <img src={product.image} alt={product.imageAlt ?? ""} className="size-full object-cover" />
        ) : (
          <div aria-hidden className="grid size-full place-items-center text-text-dim">
            {product.placeholder}
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-sm text-foreground">
              {product.href ? (
                <a href={product.href} className="no-underline hover:underline hover:underline-offset-4">
                  {product.name}
                </a>
              ) : (
                product.name
              )}
            </h3>
            {product.subtitle && <p className="text-xs text-text-dim">{product.subtitle}</p>}
          </div>
          <Price amount={product.price * quantity} currency={currency} locale={locale} size="sm" />
        </div>
        <div className="mt-auto flex items-center justify-between gap-3">
          {onQuantityChange ? (
            <QuantityStepper value={quantity} onChange={onQuantityChange} label={product.name} />
          ) : (
            <span className="font-mono text-[11px] text-text-dim">Cantidad: {quantity}</span>
          )}
          {onRemove && (
            <button type="button" onClick={onRemove} className="text-xs text-text-soft underline-offset-4 transition-colors hover:text-foreground hover:underline">
              Quitar<span className="sr-only"> {product.name}</span>
            </button>
          )}
        </div>
      </div>
    </li>
  )
}

/* ───────────── Resumen ───────────── */

type SummaryLine = {
  label: React.ReactNode
  amount: number
  /** Línea de descuento: se muestra en negativo. */
  discount?: boolean
}

type OrderSummaryProps = Omit<React.ComponentProps<"section">, "title"> & {
  title?: React.ReactNode
  lines: SummaryLine[]
  totalLabel?: React.ReactNode
  currency?: string
  locale?: string
  action?: React.ReactNode
  note?: React.ReactNode
}

/** Desglose de importes con total calculado y acción de pago. */
function OrderSummary({ title = "Resumen del pedido", lines, totalLabel = "Total", currency, locale, action, note, className, children, ...props }: OrderSummaryProps) {
  const id = React.useId()
  const total = lines.reduce((sum, line) => sum + (line.discount ? -line.amount : line.amount), 0)
  return (
    <section data-slot="order-summary" aria-labelledby={id} className={cn("grid gap-5 rounded-lg border border-border-card bg-card p-6", className)} {...props}>
      <h2 id={id} className="font-mono text-xs tracking-[0.7px] text-text-soft uppercase">
        {title}
      </h2>
      {children}
      <dl className="grid gap-3 text-sm">
        {lines.map((line, index) => (
          <div key={index} className="flex justify-between gap-3">
            <dt className="text-text-soft">{line.label}</dt>
            <dd className={cn("tabular", line.discount && "text-success")}>
              {line.discount ? "−" : ""}
              {formatMoney(line.amount, currency, locale)}
            </dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-3 border-t border-border-card pt-4">
          <dt className="text-foreground">{totalLabel}</dt>
          <dd className="tabular text-xl text-foreground">{formatMoney(total, currency, locale)}</dd>
        </div>
      </dl>
      {action}
      {note && <p className="text-center text-xs text-text-dim">{note}</p>}
    </section>
  )
}

export { Price, RatingStars, QuantityStepper, ProductCard, ProductGrid, CategoryTile, CartLineItem, OrderSummary, formatMoney }
export type { PriceProps, Product, ProductCardProps, QuantityStepperProps, CartLineItemProps, SummaryLine, OrderSummaryProps }
