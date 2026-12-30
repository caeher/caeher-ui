import * as React from "react"
import { CoffeeIcon, HeadphonesIcon, ShirtIcon } from "lucide-react"
import { Button, CartLineItem, OrderSummary } from "@caeher/ui"

const catalog = [
  { id: "1", name: "Sudadera Caeher", subtitle: "Talla M · Grafito", price: 42, placeholder: <ShirtIcon className="size-8 stroke-1" /> },
  { id: "2", name: "Auriculares de estudio", subtitle: "Arena", price: 89, placeholder: <HeadphonesIcon className="size-8 stroke-1" /> },
  { id: "3", name: "Taza de cerámica", subtitle: "350 ml", price: 16, placeholder: <CoffeeIcon className="size-8 stroke-1" /> },
]

export default function ShopCartBlock() {
  const [quantities, setQuantities] = React.useState<Record<string, number>>({ "1": 1, "2": 1, "3": 2 })
  const items = catalog.filter((product) => quantities[product.id])
  const subtotal = items.reduce((sum, product) => sum + product.price * quantities[product.id], 0)
  const shipping = subtotal >= 40 || subtotal === 0 ? 0 : 5

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="p-5 @2xl:p-8">
        <h2 className="mb-6 text-3xl font-normal tracking-[-0.05em]">Tu carrito</h2>
        <div className="grid items-start gap-8 @4xl:grid-cols-[1.6fr_1fr]">
          {items.length ? (
            <ul className="divide-y divide-border-card border-y border-border-card">
              {items.map((product) => (
                <CartLineItem
                  key={product.id}
                  product={product}
                  quantity={quantities[product.id]}
                  onQuantityChange={(quantity) => setQuantities((current) => ({ ...current, [product.id]: quantity }))}
                  onRemove={() => setQuantities((current) => { const next = { ...current }; delete next[product.id]; return next })}
                />
              ))}
            </ul>
          ) : (
            <p className="rounded-lg border border-dashed border-border-strong p-10 text-center text-sm text-text-soft">Tu carrito está vacío.</p>
          )}
          <OrderSummary
            lines={[
              { label: "Subtotal", amount: subtotal },
              { label: "Envío", amount: shipping },
              { label: "Cupón ESTUDIO10", amount: subtotal * 0.1, discount: true },
            ]}
            action={<Button size="lg" className="w-full" disabled={!items.length}>Ir a pagar</Button>}
            note="Impuestos incluidos."
          />
        </div>
      </div>
    </div>
  )
}
