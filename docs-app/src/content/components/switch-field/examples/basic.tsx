import { SwitchField } from "@caeher/ui"

export default function SwitchFieldBasic() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <SwitchField label="Modo compacto" hint="Reduce el espaciado de las listas" />
      <SwitchField label="Sincronizar" defaultChecked />
    </div>
  )
}
