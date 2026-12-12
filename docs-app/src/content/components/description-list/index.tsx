import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/description-list.tsx"],
  imports: ["DescriptionList", "DescriptionItem", "type DescriptionListItem"],
  anatomy: `
<DescriptionList columns={2}>
  <DescriptionItem term="Carné">MR21034</DescriptionItem>
  <DescriptionItem term="Observaciones" span>…</DescriptionItem>
</DescriptionList>`,
  examples: [
    { id: "basic", title: "Ficha de expediente", description: "Pasa `items` para generar los pares desde datos.", align: "start" },
    {
      id: "compose",
      title: "Composición manual",
      description: "Con `DescriptionItem` puedes poner cualquier contenido en la descripción; `span` ocupa la fila completa.",
      align: "start",
    },
  ],
  notes: ["Usa `<dl>`, `<dt>` y `<dd>`: los lectores de pantalla anuncian cada término con su valor."],
  api: [
    {
      name: "DescriptionList",
      extends: 'React.ComponentProps<"dl">',
      props: [
        { name: "items", type: "DescriptionListItem[]", description: "`{ term, description, span? }` por par." },
        { name: "columns", type: "1 | 2 | 3", default: "2", description: "Columnas a partir de `sm`." },
      ],
    },
    {
      name: "DescriptionItem",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "term", type: "React.ReactNode", required: true },
        { name: "span", type: "boolean", description: "Ocupa toda la fila." },
      ],
    },
  ],
})
