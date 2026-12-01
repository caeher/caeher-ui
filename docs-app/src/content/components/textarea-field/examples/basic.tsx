import { TextareaField } from "@caeher/ui"

export default function TextareaFieldBasic() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <TextareaField label="Bio" placeholder="Cuéntanos algo de ti" maxLength={160} showCount hint="Aparece en tu perfil" />
      <TextareaField label="Comentario" error="El comentario no puede estar vacío" />
    </div>
  )
}
