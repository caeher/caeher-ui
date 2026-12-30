import * as React from "react"
import { ShirtIcon } from "lucide-react"
import { Badge, Button, Price, QuantityStepper, RatingStars } from "@caeher/ui"

const sizes = ["S", "M", "L", "XL"]

export default function ShopQuickViewBlock() {
  const [size, setSize] = React.useState("M")
  const [quantity, setQuantity] = React.useState(1)
  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="p-5 @2xl:p-8">
        <div className="grid gap-8 @3xl:grid-cols-2">
          <div className="grid aspect-square place-items-center rounded-lg border border-border-card bg-surface-editor text-text-dim"><ShirtIcon aria-hidden className="size-24 stroke-1" /></div>
          <div className="grid content-start gap-5">
            <div className="grid gap-2">
              <Badge variant="gold">Edición 2026</Badge>
              <h2 className="text-3xl font-normal tracking-[-0.05em]">Sudadera Caeher</h2>
              <RatingStars value={4.6} count={82} />
            </div>
            <Price amount={42} compareAt={55} size="lg" />
            <p className="text-sm/[22.4px] text-text-soft">Algodón orgánico con interior cepillado. Bordado tonal del monograma en el pecho.</p>
            <fieldset className="grid gap-2">
              <legend className="mb-2 font-mono text-[11px] tracking-[0.7px] text-text-dim uppercase">Talla</legend>
              <div className="flex gap-2">
                {sizes.map((option) => (
                  <label key={option} className="cursor-pointer">
                    <input type="radio" name="qv-size" value={option} checked={size === option} onChange={() => setSize(option)} className="peer sr-only" />
                    <span className="grid size-10 place-items-center rounded-full border border-input text-sm transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50">{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="flex flex-wrap gap-3">
              <QuantityStepper value={quantity} onChange={setQuantity} label="Sudadera Caeher" />
              <Button className="flex-1">Añadir {quantity} al carrito</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
