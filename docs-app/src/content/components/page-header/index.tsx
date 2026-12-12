import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/page-header.tsx"],
  imports: ["PageHeader", "LabeledDivider"],
  anatomy: `
<PageHeader eyebrow="Servicio social" title="Mis solicitudes" description="…" actions={<Button />} />
<LabeledDivider>¿Eres una empresa u ONG?</LabeledDivider>`,
  examples: [
    { id: "basic", title: "Encabezado de pantalla", description: "Eyebrow, título `text-display`, descripción y acciones alineadas a la derecha.", align: "start" },
    { id: "divider", title: "LabeledDivider", description: "Separador con etiqueta centrada, útil en formularios de acceso." },
  ],
  api: [
    {
      name: "PageHeader",
      extends: 'React.ComponentProps<"header">',
      props: [
        { name: "title", type: "React.ReactNode", required: true },
        { name: "eyebrow", type: "React.ReactNode" },
        { name: "description", type: "React.ReactNode" },
        { name: "actions", type: "React.ReactNode" },
      ],
    },
    { name: "LabeledDivider", extends: 'React.ComponentProps<"div">', description: "Separador con `role=\"separator\"` y texto en estilo eyebrow." },
  ],
})
