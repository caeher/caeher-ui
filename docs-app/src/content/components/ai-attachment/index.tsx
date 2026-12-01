import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/ai/message.tsx"],
  imports: ["AiAttachment"],
  anatomy: `<AiAttachment type="file" name="doc.pdf" size="1,2 MB" progress={60} error="" onRemove={remove} />`,
  examples: [{ id: "basic", title: "Archivo, imagen, subida y error" }],
  api: [
    {
      name: "AiAttachment",
      extends: 'React.ComponentProps<"span">',
      props: [
        { name: "type", type: '"image" | "file"', default: '"file"', description: "`image` muestra una miniatura." },
        { name: "name", type: "string" },
        { name: "src", type: "string", description: "URL de la miniatura (con `image`)." },
        { name: "size", type: "string", description: "Tamaño ya formateado, p. ej. `\"240 KB\"`." },
        { name: "progress", type: "number", description: "0–100; muestra la barra mientras sea menor que 100." },
        { name: "error", type: "string" },
        { name: "onRemove", type: "() => void", description: "Muestra el botón de quitar." },
      ],
    },
  ],
})
