import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/portfolio.tsx"],
  imports: ["SectionHeading"],
  anatomy: `<SectionHeading eyebrow="01 / Sección" title="Título" aside="Nota lateral" />`,
  examples: [{ id: "basic", title: "Encabezado de sección", description: "En pantallas estrechas la nota lateral pasa debajo del título." }],
  api: [
    {
      name: "SectionHeading",
      extends: 'React.ComponentProps<"div"> (salvo title)',
      props: [
        { name: "title", type: "React.ReactNode", required: true },
        { name: "eyebrow", type: "React.ReactNode", description: "Antetítulo (se renderiza con `Eyebrow`)." },
        { name: "aside", type: "React.ReactNode", description: "Nota alineada a la derecha." },
      ],
    },
  ],
})
