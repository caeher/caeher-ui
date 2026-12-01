import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/portfolio.tsx"],
  imports: ["ProjectCard"],
  anatomy: `
<ProjectCard
  href="/proyecto"
  num="01"
  kind="OPEN SOURCE"
  icon={<Icon />}
  visual={<Imagen />}
  title="Título"
  description="Descripción"
  tags={["React"]}
  cta="Explorar proyecto"
  external
/>`,
  examples: [
    { id: "basic", title: "Tarjeta de proyecto" },
    { id: "grid", title: "En rejilla con visual", description: "`visual` rellena la zona superior (178 px de alto)." },
  ],
  api: [
    {
      name: "ProjectCard",
      extends: 'React.ComponentProps<"a"> (salvo title)',
      props: [
        { name: "title", type: "React.ReactNode", required: true },
        { name: "num", type: "string", description: "Número de la secuencia («01»)." },
        { name: "description", type: "React.ReactNode" },
        { name: "tags", type: "string[]" },
        { name: "kind", type: "string", description: "Etiqueta mono arriba a la izquierda de la zona visual." },
        { name: "icon", type: "React.ReactNode", description: "Icono arriba a la derecha de la zona visual." },
        { name: "visual", type: "React.ReactNode" },
        { name: "visualClassName", type: "string" },
        { name: "cta", type: "string", default: '"Explorar proyecto"' },
        { name: "external", type: "boolean", default: "false", description: "Abre en otra pestaña con `rel=\"noopener noreferrer\"`." },
        { name: "href", type: "string", default: '"#"' },
      ],
    },
  ],
})
