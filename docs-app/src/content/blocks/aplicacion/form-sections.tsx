import { ActionPanel, Button, ContentCard, FormSection, SwitchField, TextField, TextareaField } from "@caeher/ui"

export default function FormSectionsBlock() {
  return (
    <div className="grid gap-6">
      <form onSubmit={(event) => event.preventDefault()}>
        <ContentCard title="Ajustes del espacio" footer={<><Button type="reset" variant="ghost">Descartar</Button><Button type="submit">Guardar cambios</Button></>}>
          <FormSection title="Perfil público" description="Así verán tu estudio las personas invitadas.">
            <TextField name="name" label="Nombre del estudio" defaultValue="Estudio Norte" required />
            <TextareaField name="about" label="Descripción" rows={3} defaultValue="Diseñamos y construimos productos digitales para marcas independientes." hint="Aparece en las invitaciones." />
          </FormSection>
          <FormSection title="Avisos" description="Elige qué se envía por correo." className="[&>div]:border-b-0">
            <SwitchField orientation="row" name="weekly" label="Resumen semanal" defaultChecked />
            <SwitchField orientation="row" name="mentions" label="Menciones" defaultChecked />
          </FormSection>
        </ContentCard>
      </form>
      <ActionPanel title="Exportar proyectos" description="Descarga todos los archivos y su historial en un ZIP. Te avisamos por correo cuando esté listo." action={<Button variant="outline">Solicitar exportación</Button>} />
      <ActionPanel tone="danger" title="Eliminar espacio" description="Se borrarán los proyectos, archivos y miembros. No se puede deshacer." action={<Button variant="destructive">Eliminar espacio</Button>} />
    </div>
  )
}
