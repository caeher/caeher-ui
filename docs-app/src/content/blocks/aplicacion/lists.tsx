import { FileCodeIcon, FolderIcon, ImageIcon, MoreHorizontalIcon } from "lucide-react"
import { Badge, Button, ContentCard, StackedList } from "@caeher/ui"

const people = [
  { id: "1", title: "Lucía Paredes", description: "lucia.paredes@example.com", avatarFallback: "LP", meta: <Badge variant="success">Activa</Badge>, href: "#lucia" },
  { id: "2", title: "Andrés Molina", description: "andres.molina@example.com", avatarFallback: "AM", meta: <Badge variant="warning">Invitado</Badge>, href: "#andres" },
  { id: "3", title: "Sofía Rivas", description: "sofia.rivas@example.com", avatarFallback: "SR", meta: <Badge>Lectura</Badge>, href: "#sofia" },
]

const files = [
  { id: "a", icon: <ImageIcon />, title: "portada-lanzamiento.png", description: "Subido por Sofía · 2,4 MB", meta: "Hoy" },
  { id: "b", icon: <FileCodeIcon />, title: "tokens.css", description: "Sistema visual · 18 KB", meta: "Ayer" },
  { id: "c", icon: <FolderIcon />, title: "Entregas 2027", description: "14 archivos", meta: "10 dic" },
]

export default function AppUiListsBlock() {
  return (
    <div className="@container">
      <div className="grid gap-4 @4xl:grid-cols-2">
        <ContentCard title="Miembros" description="Personas con acceso al proyecto." actions={<Button size="sm">Invitar</Button>}>
          <StackedList items={people} />
        </ContentCard>
        <ContentCard title="Archivos recientes" actions={<Button size="sm" variant="outline">Ver todos</Button>} footer={<span className="font-mono text-[11px] text-text-dim">3 de 128 archivos</span>}>
          <StackedList items={files.map((file) => ({ ...file, actions: <Button size="icon-sm" variant="ghost" aria-label={`Opciones de ${file.title}`}><MoreHorizontalIcon /></Button> }))} />
        </ContentCard>
      </div>
    </div>
  )
}
