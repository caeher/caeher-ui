import { ArrowUp } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupTextarea } from "@caeher/ui"

export default function InputGroupTextareaDemo() {
  return (
    <InputGroup className="w-full max-w-md">
      <InputGroupTextarea placeholder="Escribe un comentario…" aria-label="Comentario" />
      <InputGroupAddon align="block-end">
        <InputGroupText className="text-xs">Markdown admitido</InputGroupText>
        <InputGroupButton size="icon-xs" variant="default" className="ml-auto rounded-full" aria-label="Enviar">
          <ArrowUp />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
