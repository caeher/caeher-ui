import * as React from "react"
import { AtSignIcon, CheckCheckIcon, CreditCardIcon, InboxIcon, MessageSquareIcon, UserPlusIcon } from "lucide-react"
import { Button, ContentCard, Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, ToggleGroup, ToggleGroupItem, cn } from "@caeher/ui"

const initial = [
  { id: "1", Icon: AtSignIcon, title: "Sofía te mencionó en «Página de precios»", detail: "¿Puedes revisar el texto del plan Equipo?", time: "Hace 5 min", unread: true },
  { id: "2", Icon: MessageSquareIcon, title: "Andrés respondió a tu comentario", detail: "Listo, ya está en la rama principal.", time: "Hace 40 min", unread: true },
  { id: "3", Icon: UserPlusIcon, title: "Elena se unió a Estudio Norte", detail: "Aceptó tu invitación como editora.", time: "Ayer", unread: false },
  { id: "4", Icon: CreditCardIcon, title: "Factura de diciembre disponible", detail: "18 US$ · Plan Pro", time: "1 dic", unread: false },
]

export default function NotificationsBlock() {
  const [items, setItems] = React.useState(initial)
  const [filter, setFilter] = React.useState("all")
  const unread = items.filter((item) => item.unread).length
  const visible = filter === "unread" ? items.filter((item) => item.unread) : items
  const markRead = (id?: string) => setItems((current) => current.map((item) => (!id || item.id === id ? { ...item, unread: false } : item)))

  return (
    <div className="@container mx-auto w-full max-w-2xl">
      <ContentCard
        flush
        title="Avisos"
        description={<span role="status">{unread ? `${unread} sin leer` : "Estás al día"}</span>}
        actions={<Button size="sm" variant="ghost" disabled={!unread} onClick={() => markRead()}><CheckCheckIcon /> Marcar todo</Button>}
      >
        <div className="border-b border-border-card px-5 py-3">
          <ToggleGroup type="single" variant="outline" size="sm" value={filter} onValueChange={(value) => value && setFilter(value)} aria-label="Filtrar avisos">
            <ToggleGroupItem value="all">Todos</ToggleGroupItem>
            <ToggleGroupItem value="unread">Sin leer</ToggleGroupItem>
          </ToggleGroup>
        </div>
        {visible.length ? (
          <ul className="divide-y divide-border-card">
            {visible.map(({ id, Icon, title, detail, time, unread: isUnread }) => (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => markRead(id)}
                  className="flex w-full cursor-pointer items-start gap-3 px-5 py-4 text-left transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
                >
                  <span aria-hidden className={cn("grid size-9 shrink-0 place-items-center rounded-full border", isUnread ? "border-brand-muted bg-brand-subtle text-brand-foreground" : "border-border-card bg-surface-editor text-text-dim")}><Icon className="size-4" /></span>
                  <span className="grid min-w-0 flex-1 gap-0.5">
                    <span className={cn("text-sm", isUnread ? "text-foreground" : "text-text-soft")}>{title}</span>
                    <span className="text-[13px] text-text-dim">{detail}</span>
                    <span className="mt-1 font-mono text-[11px] text-text-dim">{time}</span>
                  </span>
                  {isUnread && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-ring"><span className="sr-only">Sin leer</span></span>}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
              <EmptyTitle>Nada pendiente</EmptyTitle>
              <EmptyDescription>Los avisos nuevos aparecerán aquí.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </ContentCard>
    </div>
  )
}
