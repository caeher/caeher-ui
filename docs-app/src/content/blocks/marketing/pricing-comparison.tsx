import { CheckIcon, MinusIcon } from "lucide-react"
import { Button, MarketingHeading, MarketingSection, cn } from "@caeher/ui"

const plans = [
  { name: "Starter", price: "0 US$", cta: "Empezar gratis" },
  { name: "Pro", price: "18 US$", cta: "Probar 14 días", highlighted: true },
  { name: "Equipo", price: "48 US$", cta: "Hablar con ventas" },
]

/** Un valor por plan: texto, incluido (`true`) o no incluido (`false`). */
const groups: { title: string; rows: { label: string; values: (string | boolean)[] }[] }[] = [
  {
    title: "Proyectos",
    rows: [
      { label: "Proyectos activos", values: ["3", "Sin límite", "Sin límite"] },
      { label: "Almacenamiento", values: ["2 GB", "100 GB", "1 TB"] },
      { label: "Historial", values: ["30 días", "Completo", "Completo"] },
    ],
  },
  {
    title: "Colaboración",
    rows: [
      { label: "Personas incluidas", values: ["1", "5", "20"] },
      { label: "Revisiones con IA", values: [false, true, true] },
      { label: "Permisos por rol", values: [false, false, true] },
    ],
  },
  {
    title: "Seguridad y soporte",
    rows: [
      { label: "Acceso único (SSO)", values: [false, false, true] },
      { label: "Soporte prioritario", values: [false, true, true] },
    ],
  },
]

function Value({ value }: { value: string | boolean }) {
  if (typeof value === "string") return value
  const Icon = value ? CheckIcon : MinusIcon
  return <><Icon aria-hidden className={cn("mx-auto size-4", value ? "text-ring" : "text-text-dim")} /><span className="sr-only">{value ? "Incluido" : "No incluido"}</span></>
}

export default function PricingComparisonBlock() {
  return (
    <MarketingSection className="rounded-xl border border-border-card">
      <div className="grid gap-10">
        <MarketingHeading align="center" eyebrow="Comparativa" title="Elige con todos los datos" description="Precios al mes. Puedes cambiar de plan o cancelar cuando quieras." />
        <div role="region" aria-label="Comparativa de planes" tabIndex={0} className="overflow-x-auto outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
          <table className="w-full min-w-[620px] table-fixed border-collapse text-sm">
            <thead>
              <tr>
                <th scope="col" className="w-[31%]"><span className="sr-only">Prestación</span></th>
                {plans.map((plan) => (
                  <th key={plan.name} scope="col" className={cn("px-4 pt-5 pb-6 font-normal", plan.highlighted && "border-x border-t border-ring bg-card")}>
                    <span className="grid justify-items-center gap-1">
                      <span className="font-mono text-xs tracking-[0.7px] text-text-soft uppercase">{plan.name}</span>
                      <span className="text-3xl tracking-[-0.05em]">{plan.price}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            {groups.map((group) => (
              <tbody key={group.title}>
                <tr>
                  <th scope="rowgroup" className="pt-7 pb-2 text-left font-mono text-[11px] font-normal tracking-[0.7px] text-text-dim uppercase">{group.title}</th>
                  {plans.map((plan) => <td key={plan.name} className={cn(plan.highlighted && "border-x border-ring bg-card")} />)}
                </tr>
                {group.rows.map((row) => (
                  <tr key={row.label} className="border-t border-border-card">
                    <th scope="row" className="py-3 pr-4 text-left font-normal text-text-soft">{row.label}</th>
                    {row.values.map((value, index) => (
                      <td key={plans[index].name} className={cn("px-4 py-3 text-center", plans[index].highlighted && "border-x border-x-ring bg-card")}><Value value={value} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
            <tfoot>
              <tr>
                <td />
                {plans.map((plan) => (
                  <td key={plan.name} className={cn("p-4", plan.highlighted && "border-x border-b border-ring bg-card")}>
                    <Button size="sm" variant={plan.highlighted ? "default" : "outline"} className="w-full">{plan.cta}</Button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </MarketingSection>
  )
}
