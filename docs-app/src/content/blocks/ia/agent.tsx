import * as React from "react"
import { AiConfirmation, AiContext, AiMessage, AiPlan, AiReasoning, AiSources, AiTool, Badge, type AiPlanStep } from "@caeher/ui"

const sources = [
  { title: "Política de reembolsos", url: "https://example.com/ayuda/reembolsos" },
  { title: "Pedido 10482", url: "https://example.com/pedidos/10482" },
]

export default function AgentBlock() {
  const [decision, setDecision] = React.useState<"pending" | "approved" | "rejected">("pending")
  const steps: AiPlanStep[] = [
    { title: "Buscar el pedido", status: "done" },
    { title: "Revisar la política", status: "done" },
    { title: "Emitir el reembolso", description: "42,00 US$ a la tarjeta original", status: decision === "approved" ? "done" : decision === "pending" ? "current" : "pending" },
  ]

  return (
    <section aria-label="Agente de soporte" className="@container overflow-hidden rounded-xl border border-border-card bg-background">
      <header className="flex items-center gap-3 border-b border-border-card px-4 py-3">
        <h2 className="min-w-0 flex-1 truncate text-sm">Reembolso del pedido 10482</h2>
        {decision === "pending" ? <Badge variant="warning">Espera tu permiso</Badge> : <Badge variant={decision === "approved" ? "success" : "default"}>{decision === "approved" ? "Completado" : "Detenido"}</Badge>}
      </header>
      <div className="grid @4xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid min-w-0 content-start gap-6 p-4 @2xl:p-6">
          <AiMessage role="user">Lucía devolvió la sudadera. ¿Puedes hacerle el reembolso?</AiMessage>
          <AiMessage name="Agente" footer={<AiSources sources={sources} />}>
            <div className="grid gap-4">
              <AiReasoning duration={4}>La devolución llegó dentro de los 30 días, así que corresponde el importe completo del artículo.</AiReasoning>
              <AiTool name="buscar_pedido" status="done" defaultOpen={false} input={{ pedido: 10482 }} output={{ articulo: "Sudadera Caeher", importe: 42, devuelto: true }} />
              <p>El pedido cumple la política de devoluciones. Falta tu permiso para mover el dinero.</p>
              <AiConfirmation
                title="Reembolsar 42,00 US$"
                description="A la tarjeta terminada en 4242. Tarda de 3 a 5 días y no se puede deshacer."
                approveLabel="Reembolsar"
                rejectLabel="Ahora no"
                approvedText="Reembolso emitido"
                rejectedText="Reembolso cancelado"
                status={decision}
                onStatusChange={setDecision}
              />
            </div>
          </AiMessage>
        </div>
        <aside aria-label="Estado del agente" className="grid content-start gap-4 border-t border-border-card bg-card/50 p-4 @4xl:border-t-0 @4xl:border-l">
          <AiPlan steps={steps} />
          <AiContext inline used={18400} max={128000} breakdown={[{ label: "Conversación", value: 6200 }, { label: "Herramientas", value: 12200 }]} className="w-full" />
        </aside>
      </div>
    </section>
  )
}
