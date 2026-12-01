import { DateField } from "@caeher/ui"

export default function DateFieldBasic() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <DateField label="Fecha de nacimiento" hint="No la mostraremos públicamente" />
      <DateField label="Entrega" defaultValue={new Date()} error="La fecha ya pasó" />
    </div>
  )
}
