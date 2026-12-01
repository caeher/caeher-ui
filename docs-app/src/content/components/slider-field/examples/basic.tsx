import { SliderField } from "@caeher/ui"

export default function SliderFieldBasic() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <SliderField label="Volumen" defaultValue={[40]} showValue formatValue={(v) => `${v}%`} />
      <SliderField
        label="Precio"
        defaultValue={[200, 800]}
        min={0}
        max={1000}
        step={50}
        showValue
        formatValue={(v) => `$${v}`}
        hint="Rango por noche"
      />
    </div>
  )
}
