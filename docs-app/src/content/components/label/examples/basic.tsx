import { Input, Label, Switch } from "@caeher/ui"

export default function LabelBasic() {
  return (
    <div className="grid w-full max-w-xs gap-5">
      <div className="grid gap-2">
        <Label htmlFor="label-email">Correo</Label>
        <Input id="label-email" type="email" placeholder="tu@correo.com" />
      </div>
      <div className="flex items-center gap-2">
        <Switch id="label-switch" />
        <Label htmlFor="label-switch">Modo avión</Label>
      </div>
    </div>
  )
}
