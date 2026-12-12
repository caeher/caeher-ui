import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/plugins/quill-editor.tsx"],
  links: [{ label: "Quill", href: "https://quilljs.com/docs/quickstart" }, { label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/quill" }],
  imports: ["QuillEditor"],
  importFrom: "@caeher/ui/quill-editor",
  peers: ["quill@2.0.2"],
  anatomy: `import "quill/dist/quill.snow.css"

<QuillEditor value={html} onChange={setHtml} toolbar="essential" />`,
  examples: [
    { id: "basic", title: "Barra esencial" },
    { id: "full", title: "Barra completa", description: "`toolbar` acepta `minimal`, `essential`, `full` o la configuración de Quill." },
    { id: "bubble", title: "Tema burbuja", description: "Las herramientas aparecen al seleccionar texto." },
  ],
  notes: [
    "Para proyectos nuevos recomendamos `RichTextEditor`. Usa este si ya trabajas con contenido o módulos de Quill.",
    "Importa la hoja de estilos de Quill del tema que uses. Los colores salen de los tokens de Caeher.",
    "Quill 2.0.3 tiene un fallo XSS al exportar HTML (GHSA-v3m3-f69x-jf25): usa la 2.0.2. Sanea siempre el HTML en el servidor.",
  ],
  api: [
    {
      name: "QuillEditor",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "value / defaultValue", type: "string", description: "HTML." },
        { name: "onChange", type: "(html: string) => void" },
        { name: "toolbar", type: '"minimal" | "essential" | "full" | QuillToolbar', default: '"essential"', description: "Se lee al montar." },
        { name: "theme", type: '"snow" | "bubble"', default: '"snow"', description: "Se lee al montar." },
        { name: "modules", type: 'QuillOptions["modules"]', description: "Módulos adicionales. Se leen al montar." },
        { name: "placeholder", type: "string", default: '"Escribe aquí…"' },
        { name: "label", type: "string", default: '"Texto"' },
        { name: "disabled", type: "boolean", default: "false" },
        { name: "onReady", type: "(quill: Quill) => void", description: "Da acceso a la instancia." },
      ],
    },
  ],
})
