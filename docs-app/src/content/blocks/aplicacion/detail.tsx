import { CheckIcon, DownloadIcon, EyeIcon, SendIcon } from "lucide-react"
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, Button, ContentCard, DescriptionList, DocList, DocRow,
  PageHeader, StatusBadge, Timeline, TimelineItem,
} from "@caeher/ui"

const documents = [
  { name: "Propuesta firmada.pdf", meta: "PDF · 1,2 MB" },
  { name: "Presupuesto 2027.xlsx", meta: "Excel · 84 KB" },
]

export default function DetailBlock() {
  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid gap-5 p-4 @2xl:p-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#solicitudes">Solicitudes</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>SOL-0142</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <PageHeader
          title={<span className="flex flex-wrap items-center gap-3">Rediseño del sitio <StatusBadge status="en_revision" /></span>}
          description="Solicitud de Estudio Norte, enviada el 2 de diciembre de 2026."
          actions={<><Button variant="outline" size="sm">Pedir cambios</Button><Button size="sm"><CheckIcon /> Aprobar</Button></>}
        />
        <div className="grid items-start gap-4 @4xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <div className="grid gap-4">
            <ContentCard title="Datos de la solicitud">
              <DescriptionList
                items={[
                  { term: "Cliente", description: "Estudio Norte" },
                  { term: "Responsable", description: "Ana Beltrán" },
                  { term: "Presupuesto", description: <span className="tabular">12.400,00 US$</span> },
                  { term: "Entrega prevista", description: "26 de febrero de 2027" },
                  { term: "Alcance", span: true, description: "Página de inicio, precios y blog. Incluye migrar el contenido actual y formar al equipo de marketing." },
                ]}
              />
            </ContentCard>
            <ContentCard title="Documentos" actions={<Button size="sm" variant="outline">Adjuntar</Button>}>
              <DocList>
                {documents.map((doc) => (
                  <DocRow key={doc.name} {...doc} actions={<Button size="icon-sm" variant="ghost" aria-label={`Descargar ${doc.name}`}><DownloadIcon /></Button>} />
                ))}
              </DocList>
            </ContentCard>
          </div>
          <ContentCard title="Historial">
            <Timeline>
              <TimelineItem tone="info" icon={<EyeIcon />} title="En revisión" time={<time dateTime="2026-12-04">4 dic</time>}>Ana Beltrán empezó a revisar la solicitud.</TimelineItem>
              <TimelineItem tone="success" icon={<CheckIcon />} title="Presupuesto validado" time={<time dateTime="2026-12-03">3 dic</time>}>Aprobado por Finanzas.</TimelineItem>
              <TimelineItem icon={<SendIcon />} title="Solicitud enviada" time={<time dateTime="2026-12-02">2 dic</time>}>Estudio Norte adjuntó dos documentos.</TimelineItem>
            </Timeline>
          </ContentCard>
        </div>
      </div>
    </div>
  )
}
