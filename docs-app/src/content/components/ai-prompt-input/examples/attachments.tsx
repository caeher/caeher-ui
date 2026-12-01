import * as React from "react"
import { Globe } from "lucide-react"
import { AiAttachment, AiPromptInput, Button } from "@caeher/ui"

export default function AiPromptInputAttachments() {
  const [files, setFiles] = React.useState(["diseño.png", "notas.md"])
  const [web, setWeb] = React.useState(false)
  return (
    <AiPromptInput
      className="w-full max-w-xl"
      onAttach={() => setFiles((f) => [...f, `archivo-${f.length + 1}.txt`])}
      attachments={files.map((name) => (
        <AiAttachment key={name} name={name} size="12 KB" onRemove={() => setFiles((f) => f.filter((x) => x !== name))} />
      ))}
      tools={
        <Button
          type="button"
          size="xs"
          variant={web ? "secondary" : "ghost"}
          aria-pressed={web}
          onClick={() => setWeb((w) => !w)}
        >
          <Globe />
          Web
        </Button>
      }
    />
  )
}
