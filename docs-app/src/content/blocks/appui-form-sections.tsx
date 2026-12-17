import { ActionPanel, Button, ContentCard, FormSection, Input, Label, Switch, Textarea } from "@caeher/ui"

export default function AppUiFormSectionsBlock() {
  return (
    <div className="grid gap-6">
      <ContentCard title="Ajustes del espacio" footer={<><Button variant="ghost">Cancelar</Button><Button>Guardar cambios</Button></>}>
        <FormSection title="Perfil público" description="Así verán tu estudio las personas invitadas.">
          <div className="grid gap-2"><Label htmlFor="fs-name">Nombre del estudio</Label><Input id="fs-name" defaultValue="Estudio Norte" /></div>
          <div className="grid gap-2"><Label htmlFor="fs-about">Descripción</Label><Textarea id="fs-about" rows={3} defaultValue="Diseñamos y construimos productos digitales para marcas independientes." /></div>
        </FormSection>
        <FormSection title="Avisos" description="Elige qué se envía por correo." className="[&>div]:border-b-0">
          <div className="flex items-center justify-between gap-4"><Label htmlFor="fs-weekly">Resumen semanal</Label><Switch id="fs-weekly" defaultChecked /></div>
          <div className="flex items-center justify-between gap-4"><Label htmlFor="fs-mentions">Menciones</Label><Switch id="fs-mentions" defaultChecked /></div>
        </FormSection>
      </ContentCard>
      <ActionPanel title="Exportar proyectos" description="Descarga todos los archivos y su historial en un ZIP. Te avisamos por correo cuando esté listo." action={<Button variant="outline">Solicitar exportación</Button>} />
      <ActionPanel tone="danger" title="Eliminar espacio" description="Se borrarán los proyectos, archivos y miembros. No se puede deshacer." action={<Button variant="destructive">Eliminar espacio</Button>} />
    </div>
  )
}
