import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/prompt-input.tsx"],
  imports: ["AiContext"],
  anatomy: `<AiContext used={used} max={max} breakdown={[{ label, value }]} inline={false} />`,
  examples: [
    { id: "basic", title: "Botón con detalle", description: "Un anillo muestra el porcentaje; al pulsarlo aparece el desglose. Desde el 80 % se marca en aviso." },
    { id: "inline", title: "En línea" },
  ],
  api: [
    {
      name: "AiContext",
      props: [
        { name: "used", type: "number", required: true, description: "Tokens usados." },
        { name: "max", type: "number", required: true, description: "Ventana máxima de contexto." },
        { name: "breakdown", type: "{ label: string; value: number }[]", default: "[]" },
        { name: "inline", type: "boolean", default: "false", description: "Muestra la tarjeta en línea en lugar del botón con popover." },
        { name: "className", type: "string" },
      ],
    },
  ],
})
