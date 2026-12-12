import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/timeline.tsx"],
  imports: ["Timeline", "TimelineItem"],
  anatomy: `
<Timeline>
  <TimelineItem title="Solicitud enviada" time="12/11/2026" tone="info">
    Descripción opcional del movimiento.
  </TimelineItem>
</Timeline>`,
  examples: [
    {
      id: "expediente",
      title: "Historial de un expediente",
      description: "Cada movimiento lleva un `tone` como `StatusBadge` y un `icon` opcional en lugar del punto.",
      align: "start",
    },
    { id: "compact", title: "Bitácora sin íconos", description: "Sin `icon` se dibuja un punto del color del tono.", align: "start" },
  ],
  notes: [
    "Se renderiza como `<ol>`: el orden de las entradas es significativo para lectores de pantalla.",
    "Usa `<time dateTime>` dentro de `time` cuando la fecha deba ser legible por máquina.",
  ],
  api: [
    { name: "Timeline", extends: 'React.ComponentProps<"ol">', description: "Lista ordenada que dibuja la línea entre entradas." },
    {
      name: "TimelineItem",
      extends: 'React.ComponentProps<"li">',
      props: [
        { name: "title", type: "React.ReactNode", required: true },
        { name: "time", type: "React.ReactNode", description: "Fecha u hora, alineada a la derecha con cifras tabulares." },
        { name: "icon", type: "React.ReactNode", description: "Sustituye al punto del marcador." },
        { name: "tone", type: '"default" | "brand" | "info" | "success" | "warning"', default: '"default"' },
        { name: "children", type: "React.ReactNode", description: "Detalle del movimiento." },
      ],
    },
  ],
})
