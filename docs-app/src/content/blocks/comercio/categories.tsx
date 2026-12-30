import { RotateCcwIcon, ShieldCheckIcon, TruckIcon } from "lucide-react"
import { CategoryTile, FeatureGrid, MarketingHeading } from "@caeher/ui"

export default function ShopCategoriesBlock() {
  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid gap-10 p-5 @2xl:p-8">
        <MarketingHeading title="Compra por categoría" actions={<a href="#categorias" className="text-sm text-brand-foreground underline-offset-4 hover:underline">Ver todas →</a>} />
        <div className="grid gap-4 @3xl:grid-cols-3">
          <CategoryTile href="#ropa" title="Ropa" description="Sudaderas, camisetas y gorras" className="bg-[radial-gradient(circle_at_30%_20%,var(--brand-muted),transparent_60%)] @3xl:row-span-2 @3xl:min-h-full" />
          <CategoryTile href="#papeleria" title="Papelería" description="Cuadernos y láminas" />
          <CategoryTile href="#escritorio" title="Escritorio" description="Tazas, luces y accesorios" />
        </div>
        <FeatureGrid
          variant="inline"
          items={[
            { icon: <TruckIcon />, title: "Envío gratis", description: "En pedidos desde 40 USD." },
            { icon: <RotateCcwIcon />, title: "Devoluciones fáciles", description: "Tienes 30 días para cambiar de idea." },
            { icon: <ShieldCheckIcon />, title: "Pago seguro", description: "Tarjeta, transferencia o PayPal." },
          ]}
        />
      </div>
    </div>
  )
}
