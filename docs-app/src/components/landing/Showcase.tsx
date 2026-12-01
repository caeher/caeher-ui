import * as React from "react"
import { Reveal, Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../src"
import { usePrefersReducedMotion } from "../../lib/use-reduced-motion"
import {
  AccountFormDemo,
  AiAgentDemo,
  AiChatDemo,
  ButtonPlaygroundDemo,
  DangerZoneDemo,
  DataTableDemo,
  MetricsDemo,
  NotificationsDemo,
} from "./showcase-demos"

type Category = "cards" | "forms" | "ai" | "playground"

type ShowcaseItem = { id: string; Demo: React.ComponentType; categories: Category[] }

/** Orden pensado para el masonry por columnas (se rellena de arriba abajo). */
const ITEMS: ShowcaseItem[] = [
  { id: "metrics", Demo: MetricsDemo, categories: ["cards"] },
  { id: "account", Demo: AccountFormDemo, categories: ["forms"] },
  { id: "ai-chat", Demo: AiChatDemo, categories: ["ai"] },
  { id: "notifications", Demo: NotificationsDemo, categories: ["forms", "cards"] },
  { id: "data-table", Demo: DataTableDemo, categories: ["cards"] },
  { id: "ai-agent", Demo: AiAgentDemo, categories: ["ai"] },
  { id: "playground", Demo: ButtonPlaygroundDemo, categories: ["playground"] },
  { id: "danger", Demo: DangerZoneDemo, categories: ["cards", "forms"] },
]

const TABS: { value: "all" | Category; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "cards", label: "Cards" },
  { value: "forms", label: "Formularios" },
  { value: "ai", label: "IA" },
  { value: "playground", label: "Playground" },
]

/** Showcase de demos vivos en grid tipo masonry, filtrable por pestañas. */
export function Showcase() {
  const [tab, setTab] = React.useState<(typeof TABS)[number]["value"]>("all")
  const reduced = usePrefersReducedMotion()

  return (
    <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)} className="grid gap-6">
      <TabsList aria-label="Filtrar ejemplos" className="mx-auto max-w-full overflow-x-auto">
        {TABS.map((t) => (
          <TabsTrigger key={t.value} value={t.value}>
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map((t) => {
        const items = t.value === "all" ? ITEMS : ITEMS.filter((i) => i.categories.includes(t.value as Category))
        return (
          <TabsContent key={t.value} value={t.value} className="mt-0">
            <div className={items.length > 1 ? "columns-1 gap-4 md:columns-2 xl:columns-3" : "mx-auto max-w-xl"}>
              {items.map(({ id, Demo }, i) => (
                <div key={id} className="mb-4 break-inside-avoid">
                  {reduced ? (
                    <Demo />
                  ) : (
                    <Reveal onView delay={Math.min(i, 5) * 60}>
                      <Demo />
                    </Reveal>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
