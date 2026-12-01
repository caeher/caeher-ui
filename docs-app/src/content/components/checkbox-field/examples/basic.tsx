import { CheckboxField } from "@caeher/ui"

export default function CheckboxFieldBasic() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <CheckboxField label="Recibir novedades" hint="Un correo al mes, como mucho" defaultChecked />
      <CheckboxField label="Acepto los términos" error="Debes aceptarlos para continuar" required />
      <CheckboxField label="Opción desactivada" disabled />
    </div>
  )
}
