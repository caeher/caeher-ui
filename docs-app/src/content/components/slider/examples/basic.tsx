import { Slider } from "@caeher/ui"

export default function SliderBasic() {
  return (
    <div className="flex w-full max-w-sm items-center gap-10">
      <div className="grid flex-1 gap-8">
        <Slider defaultValue={[40]} aria-label="Volumen" />
        <Slider defaultValue={[20, 70]} step={5} aria-label="Rango de precio" />
      </div>
      <Slider defaultValue={[60]} orientation="vertical" aria-label="Brillo" />
    </div>
  )
}
