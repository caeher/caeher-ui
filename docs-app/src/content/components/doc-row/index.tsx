import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/doc-row.tsx"],
  imports: ["DocRow", "DocList"],
  anatomy: `
<DocList>
  <DocRow name="Carta de aceptación.pdf" meta="PDF · 240 KB" actions={<Button />} />
</DocList>`,
  examples: [
    { id: "list", title: "Documentos del expediente", description: "Fila de documento con icono, nombre, metadatos y acciones." },
  ],
  api: [
    {
      name: "DocRow",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "name", type: "React.ReactNode", required: true },
        { name: "meta", type: "React.ReactNode" },
        { name: "icon", type: "React.ReactNode", default: "<FileTextIcon />" },
        { name: "actions", type: "React.ReactNode" },
      ],
    },
    { name: "DocList", extends: 'React.ComponentProps<"div">', description: "Pila vertical de `DocRow`." },
  ],
})
