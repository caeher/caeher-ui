import { TextField } from "@caeher/ui"

export default function TextFieldBasic() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <TextField label="Nombre" placeholder="Cristian" hint="Como aparecerá en tu perfil" required />
      <TextField label="Usuario" defaultValue="ca" error="Mínimo 3 caracteres" />
      <TextField label="Empresa" placeholder="Opcional" disabled />
    </div>
  )
}
