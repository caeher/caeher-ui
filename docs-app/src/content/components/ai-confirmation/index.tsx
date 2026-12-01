import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/blocks.tsx"],
  imports: ["AiConfirmation"],
  anatomy: `<AiConfirmation title="¿Ejecutar?" description="Detalle" onApprove={run} onReject={cancel} destructive={false} />`,
  examples: [{ id: "basic", title: "Aprobar o rechazar", description: "Tras decidir, la tarjeta muestra el resultado (`approvedText` / `rejectedText`)." }],
  api: [
    {
      name: "AiConfirmation",
      extends: 'React.ComponentProps<"div"> (salvo title)',
      props: [
        { name: "title", type: "string", required: true },
        { name: "description", type: "React.ReactNode" },
        { name: "status / defaultStatus", type: '"pending" | "approved" | "rejected"', default: '"pending"' },
        { name: "onStatusChange", type: "(status) => void" },
        { name: "onApprove / onReject", type: "() => void" },
        { name: "approveLabel / rejectLabel", type: "string", default: '"Aprobar" / "Rechazar"' },
        { name: "approvedText / rejectedText", type: "string", default: '"Aprobado" / "Rechazado"' },
        { name: "destructive", type: "boolean", default: "false", description: "Estilo de acción destructiva en el botón de aprobar." },
      ],
    },
  ],
})
