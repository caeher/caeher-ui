import { Input } from "@caeher/ui"

export default function InputBasic() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Input placeholder="Texto" aria-label="Texto" />
      <Input type="email" placeholder="correo@ejemplo.com" aria-label="Correo" />
      <Input type="password" defaultValue="secreto" aria-label="Contraseña" />
      <Input placeholder="Inválido" aria-invalid aria-label="Inválido" />
      <Input placeholder="Desactivado" disabled aria-label="Desactivado" />
    </div>
  )
}
