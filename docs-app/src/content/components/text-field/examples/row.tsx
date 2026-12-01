import { SelectField, SwitchField, TextField } from "@caeher/ui"

export default function TextFieldRow() {
  return (
    <div className="grid w-full max-w-xl gap-5">
      <TextField orientation="row" label="Nombre" hint="Visible en tu perfil" defaultValue="Cristian" />
      <TextField orientation="row" label="Correo" defaultValue="cristian@" error="Correo no válido" />
      <SelectField
        orientation="row"
        label="Idioma"
        defaultValue="es"
        options={[
          { value: "es", label: "Español" },
          { value: "en", label: "English" },
        ]}
      />
      <SwitchField orientation="row" label="Notificaciones" hint="Avisos por correo" defaultChecked />
    </div>
  )
}
