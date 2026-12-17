import { MoreVerticalIcon } from "lucide-react"
import { Button, GridList, PageHeader } from "@caeher/ui"

const projects = [
  { id: "1", mark: "LN", title: "Lanzamiento", description: "12 miembros", meta: "Actualizado hoy" },
  { id: "2", mark: "DS", markClassName: "text-success", title: "Sistema de diseño", description: "8 miembros", meta: "Hace 2 días" },
  { id: "3", mark: "MB", markClassName: "text-info", title: "App móvil", description: "5 miembros", meta: "Hace 1 semana" },
  { id: "4", mark: "WB", markClassName: "text-warning", title: "Sitio web", description: "16 miembros", meta: "Hace 3 semanas" },
]

export default function AppUiGridListBlock() {
  return (
    <div className="@container grid gap-6 rounded-xl border border-border-card bg-background p-5">
      <PageHeader eyebrow="Espacios" title="Tus proyectos" actions={<Button size="sm">Nuevo proyecto</Button>} />
      <GridList items={projects.map((project) => ({ ...project, href: `#${project.id}`, actions: <Button size="icon-sm" variant="ghost" aria-label={`Opciones de ${project.title}`}><MoreVerticalIcon /></Button> }))} />
    </div>
  )
}
