import { SwitchField } from "@caeher/ui"

export default function SwitchFieldRow() {
  return (
    <div className="grid w-full max-w-xl gap-5">
      <SwitchField orientation="row" label="Correos de marketing" hint="Novedades y ofertas" />
      <SwitchField orientation="row" label="Avisos de seguridad" hint="Siempre recomendados" defaultChecked />
      <SwitchField orientation="row" label="Beta" hint="Requiere plan Pro" disabled />
    </div>
  )
}
