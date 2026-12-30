import * as React from "react"
import { HeadphonesIcon, LockIcon, ShirtIcon } from "lucide-react"
import { Button, CartLineItem, EmailField, FormSection, OrderSummary, RadioGroupField, TextField, formatMoney } from "@caeher/ui"

const items = [
  { quantity: 1, product: { name: "Sudadera Caeher", subtitle: "Talla M · Grafito", price: 42, placeholder: <ShirtIcon className="size-8 stroke-1" /> } },
  { quantity: 1, product: { name: "Auriculares de estudio", subtitle: "Arena", price: 89, placeholder: <HeadphonesIcon className="size-8 stroke-1" /> } },
]
const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

const shipping: Record<string, { label: string; description: string; price: number }> = {
  estandar: { label: "Estándar", description: "De 3 a 5 días · Gratis", price: 0 },
  expres: { label: "Exprés", description: `Al día siguiente · ${formatMoney(12)}`, price: 12 },
}

export default function CheckoutBlock() {
  const formId = React.useId()
  const [method, setMethod] = React.useState("estandar")
  const total = subtotal + shipping[method].price

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid items-start gap-8 p-5 @2xl:p-8 @5xl:grid-cols-[1.6fr_1fr]">
        <form id={formId} onSubmit={(event) => event.preventDefault()}>
          <h2 className="text-3xl font-normal tracking-[-0.05em]">Pagar</h2>
          <FormSection title="Contacto" description="Para enviarte el recibo y el seguimiento.">
            <EmailField name="email" label="Correo electrónico" required />
          </FormSection>
          <FormSection title="Entrega" description="Enviamos a todo el país.">
            <TextField name="name" label="Nombre completo" autoComplete="shipping name" required />
            <TextField name="address" label="Dirección" autoComplete="shipping street-address" required />
            <div className="grid gap-5 @md:grid-cols-2">
              <TextField name="city" label="Ciudad" autoComplete="shipping address-level2" required />
              <TextField name="postal" label="Código postal" autoComplete="shipping postal-code" inputMode="numeric" required />
            </div>
            <RadioGroupField
              label="Método de envío"
              name="shipping"
              value={method}
              onValueChange={setMethod}
              options={Object.entries(shipping).map(([value, { label, description }]) => ({ value, label, description }))}
            />
          </FormSection>
          {/* En producción, usa los campos seguros de tu pasarela: los datos de la tarjeta no deben pasar por tu servidor. */}
          <FormSection title="Pago" description="Conexión cifrada." className="[&>div]:border-b-0 [&>div]:pb-0">
            <TextField name="card" label="Número de tarjeta" autoComplete="cc-number" inputMode="numeric" placeholder="0000 0000 0000 0000" required />
            <div className="grid gap-5 @md:grid-cols-2">
              <TextField name="expiry" label="Caducidad" autoComplete="cc-exp" inputMode="numeric" placeholder="MM/AA" required />
              <TextField name="cvc" label="CVC" autoComplete="cc-csc" inputMode="numeric" placeholder="123" required />
            </div>
          </FormSection>
        </form>
        <OrderSummary
          lines={[{ label: "Subtotal", amount: subtotal }, { label: `Envío ${shipping[method].label.toLowerCase()}`, amount: shipping[method].price }]}
          action={<Button type="submit" form={formId} size="lg" className="w-full"><LockIcon /> Pagar {formatMoney(total)}</Button>}
          note="Impuestos incluidos."
        >
          <ul className="-my-3 divide-y divide-border-card">{items.map((item) => <CartLineItem key={item.product.name} {...item} />)}</ul>
        </OrderSummary>
      </div>
    </div>
  )
}
