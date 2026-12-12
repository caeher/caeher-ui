import { Button, LabeledDivider } from "@caeher/ui"

export default function LabeledDividerExample() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Button>Ingresar con correo institucional</Button>
      <LabeledDivider>¿Eres una empresa u ONG?</LabeledDivider>
      <Button variant="outline">Registrar organización</Button>
    </div>
  )
}
