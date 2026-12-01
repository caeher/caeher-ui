import { NumberField } from "@caeher/ui"

export default function NumberFieldBasic() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <NumberField label="Entradas" defaultValue={2} min={1} max={10} hint="Máximo 10 por pedido" />
      <NumberField label="Precio" prefix="$" defaultValue={19.99} step={0.01} showStepper={false} />
      <NumberField label="Peso" suffix="kg" defaultValue={70} step={0.5} />
    </div>
  )
}
