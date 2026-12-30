import { MailIcon } from "lucide-react"
import { MarketingHeading, MarketingSection, TeamGrid } from "@caeher/ui"

const members = [
  { name: "Ana Beltrán", role: "Producto", bio: "Diez años diseñando herramientas para equipos creativos.", links: [{ label: "Correo", href: "mailto:ana@example.com", icon: <MailIcon /> }] },
  { name: "Diego Ramos", role: "Ingeniería", bio: "Lidera la plataforma y la seguridad de los datos.", links: [{ label: "Correo", href: "mailto:diego@example.com", icon: <MailIcon /> }] },
  { name: "Marta Solís", role: "Diseño", bio: "Cuida el sistema visual y cada detalle de la interfaz." },
]

export default function MarketingTeamBlock() {
  return (
    <MarketingSection className="rounded-xl border border-border-card">
      <div className="grid gap-10">
        <MarketingHeading eyebrow="Equipo" title="Las personas detrás de Caeher" description="Un equipo pequeño, cerca de quienes usan el producto." />
        <TeamGrid members={members} />
        <TeamGrid variant="compact" members={[{ name: "Iván Pérez", role: "Soporte" }, { name: "Laura Gil", role: "Datos" }, { name: "Omar Ruiz", role: "Ventas" }, { name: "Nadia Flores", role: "Comunidad" }]} />
      </div>
    </MarketingSection>
  )
}
