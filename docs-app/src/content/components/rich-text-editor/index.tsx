import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/plugins/rich-text-editor.tsx"],
  links: [{ label: "Tiptap", href: "https://tiptap.dev/docs" }, { label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/tip-tap" }],
  imports: ["RichTextEditor"],
  importFrom: "@caeher/ui/rich-text-editor",
  peers: ["@tiptap/core", "@tiptap/react", "@tiptap/pm", "@tiptap/starter-kit", "@tiptap/extensions"],
  anatomy: `<RichTextEditor value={html} onChange={setHtml} label="Descripción" />`,
  examples: [
    { id: "basic", title: "Editor con barra", description: "Títulos, formato, listas, citas y enlaces. Admite los atajos habituales, como Ctrl+B." },
    { id: "footer", title: "Contador y solo lectura", description: "`footer` recibe el editor de Tiptap." },
  ],
  notes: ["Es un complemento opcional: Tiptap queda como *peer dependency* y no pesa en las apps que no lo usan.", "Devuelve HTML. Sanéalo en el servidor antes de guardarlo o mostrarlo, y muéstralo con `Typeset`."],
  api: [
    {
      name: "RichTextEditor",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "value / defaultValue", type: "string", description: "HTML." },
        { name: "onChange", type: "(html: string) => void", description: "Cadena vacía si no hay contenido." },
        { name: "placeholder", type: "string", default: '"Escribe aquí…"' },
        { name: "label", type: "string", default: '"Texto"', description: "Nombre accesible." },
        { name: "toolbar", type: "boolean", default: "true" },
        { name: "disabled", type: "boolean", default: "false" },
        { name: "name", type: "string", description: "Añade un campo oculto con el HTML para formularios." },
        { name: "extensions", type: "Extensions", description: "Extensiones adicionales de Tiptap." },
        { name: "footer", type: "(editor: Editor) => React.ReactNode" },
      ],
    },
  ],
})
