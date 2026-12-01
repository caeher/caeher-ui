import * as React from "react"
import { AiPromptInput } from "@caeher/ui"

export default function AiPromptInputBasic() {
  const [status, setStatus] = React.useState<"idle" | "streaming">("idle")
  const [last, setLast] = React.useState("")
  return (
    <div className="grid w-full max-w-xl gap-2">
      <AiPromptInput
        status={status}
        onSubmit={(text) => {
          setLast(text)
          setStatus("streaming")
          setTimeout(() => setStatus("idle"), 2000)
        }}
        onStop={() => setStatus("idle")}
      />
      <p className="font-mono text-xs text-text-dim">último envío: {last || "—"}</p>
    </div>
  )
}
