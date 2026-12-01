import { Label, Textarea } from "@caeher/ui"

export default function TextareaBasic() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <div className="grid gap-2">
        <Label htmlFor="message">Mensaje</Label>
        <Textarea id="message" placeholder="Escribe tu mensaje…" />
      </div>
      <Textarea placeholder="Desactivado" disabled aria-label="Desactivado" />
    </div>
  )
}
