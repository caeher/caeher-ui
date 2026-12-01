import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/prompt-input.tsx"],
  imports: ["AiPromptInput", "AiAttachment"],
  anatomy: `
<AiPromptInput
  status="idle"
  onSubmit={send}
  onStop={stop}
  onAttach={attach}
  attachments={<AiAttachment />}
  tools={<Button />}
  model={<AiModelSelector />}
/>`,
  examples: [
    { id: "basic", title: "Envío y parada", description: "Enter envía y Shift+Enter añade una línea. Mientras `status` es `streaming` o `submitted`, el botón pasa a «Detener»." },
    { id: "attachments", title: "Adjuntos y herramientas", description: "`onAttach` muestra el botón de adjuntar; `tools` añade controles junto a él." },
  ],
  api: [
    {
      name: "AiPromptInput",
      extends: 'React.ComponentProps<"form"> (salvo onSubmit y onChange)',
      props: [
        { name: "value / defaultValue", type: "string" },
        { name: "onChange", type: "(value: string) => void" },
        { name: "onSubmit", type: "(value: string) => void", description: "Se llama con el texto al pulsar Enter o «Enviar»." },
        { name: "status", type: '"idle" | "submitted" | "streaming" | "disabled"', default: '"idle"' },
        { name: "onStop", type: "() => void" },
        { name: "onAttach", type: "() => void", description: "Si se define, muestra el botón de adjuntar." },
        { name: "attachments", type: "React.ReactNode", description: "Chips de adjuntos sobre el campo." },
        { name: "tools", type: "React.ReactNode" },
        { name: "model", type: "React.ReactNode", description: "Selector de modelo, p. ej. `AiModelSelector`." },
        { name: "placeholder", type: "string", default: '"Pregunta lo que quieras…"' },
        { name: "busyPlaceholder", type: "string", default: '"Generando respuesta…"' },
        { name: "maxHeight", type: "number", default: "200", description: "Alto máximo del textarea antes de hacer scroll." },
        { name: "label", type: "string", default: '"Mensaje"', description: "Nombre accesible del campo." },
      ],
    },
  ],
})
