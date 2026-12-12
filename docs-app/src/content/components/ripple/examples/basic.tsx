import { Button, Ripple } from "@caeher/ui"

export default function RippleBasic() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button className="relative">
        Guardar
        <Ripple />
      </Button>
      <Button variant="outline" className="relative">
        Cancelar
        <Ripple color="var(--primary)" />
      </Button>
    </div>
  )
}
