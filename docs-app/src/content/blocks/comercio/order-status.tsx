import { CheckIcon, HeadphonesIcon, PackageIcon, ShirtIcon, TruckIcon } from "lucide-react"
import { Button, CartLineItem, ContentCard, DescriptionList, PageHeader, Progress, StatusBadge, Timeline, TimelineItem } from "@caeher/ui"

const items = [
  { quantity: 1, product: { name: "Sudadera Caeher", subtitle: "Talla M · Grafito", price: 42, placeholder: <ShirtIcon className="size-8 stroke-1" /> } },
  { quantity: 1, product: { name: "Auriculares de estudio", subtitle: "Arena", price: 89, placeholder: <HeadphonesIcon className="size-8 stroke-1" /> } },
]

export default function OrderStatusBlock() {
  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid gap-6 p-5 @2xl:p-8">
        <PageHeader eyebrow="Pedido 10482" title="Tu pedido va en camino" description="Llega el jueves 7 de enero, entre las 9:00 y las 13:00." actions={<Button variant="outline" size="sm">Ver factura</Button>} />
        <div className="grid gap-2 rounded-lg border border-border-card bg-card p-5">
          <Progress value={50} aria-label="Avance del envío" />
          <ol className="flex justify-between gap-2 text-xs text-text-dim">
            <li className="text-foreground">Confirmado</li>
            <li aria-current="step" className="text-ring">En camino</li>
            <li>Entregado</li>
          </ol>
        </div>
        <div className="grid items-start gap-4 @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="grid gap-4">
            <ContentCard title="Artículos" flush>
              <ul className="divide-y divide-border-card px-5">{items.map((item) => <CartLineItem key={item.product.name} {...item} />)}</ul>
            </ContentCard>
            <ContentCard title="Datos de entrega">
              <DescriptionList
                items={[
                  { term: "Dirección", description: "Calle La Mascota 12, San Salvador" },
                  { term: "Método", description: "Envío estándar" },
                  { term: "Pago", description: "Tarjeta terminada en 4242" },
                  { term: "Total", description: <span className="tabular">131,00 US$</span> },
                ]}
              />
            </ContentCard>
          </div>
          <ContentCard title="Seguimiento" actions={<StatusBadge label="En tránsito" tone="info" />}>
            <Timeline>
              <TimelineItem tone="info" icon={<TruckIcon />} title="En el centro de reparto" time={<time dateTime="2027-01-06T08:20">6 ene, 8:20</time>}>Santa Tecla</TimelineItem>
              <TimelineItem icon={<PackageIcon />} title="Paquete preparado" time={<time dateTime="2027-01-05T16:05">5 ene, 16:05</time>}>Almacén central</TimelineItem>
              <TimelineItem icon={<CheckIcon />} title="Pedido confirmado" time={<time dateTime="2027-01-04T11:32">4 ene, 11:32</time>}>Recibimos tu pago.</TimelineItem>
            </Timeline>
          </ContentCard>
        </div>
      </div>
    </div>
  )
}
