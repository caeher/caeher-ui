import { EmailField, PasswordField, PhoneField, SearchField, UrlField } from "@caeher/ui"

export default function TextFieldTyped() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <EmailField label="Correo" placeholder="tu@correo.com" />
      <PasswordField label="Contraseña" hint="Mínimo 8 caracteres" />
      <UrlField label="Sitio web" placeholder="https://" />
      <PhoneField label="Teléfono" placeholder="+503 7000 0000" />
      <SearchField label="Buscar" placeholder="Buscar proyectos…" />
    </div>
  )
}
