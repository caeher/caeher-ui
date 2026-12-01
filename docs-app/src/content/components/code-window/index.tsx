import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/portfolio.tsx"],
  imports: ["CodeWindow"],
  anatomy: `
<CodeWindow
  title="workspace"
  files={["a.tsx", "b.ts"]}
  activeFile="a.tsx"
  lines={["…"]}
  caret
  statusLeft="main"
  statusRight="TypeScript"
  aside={<Panel />}
/>`,
  examples: [
    { id: "basic", title: "Ventana de editor", description: "Decorativa: las líneas se resaltan con la sintaxis de TS." },
    { id: "files", title: "Pestañas controladas", description: "Cambia `lines` según el archivo activo." },
  ],
  api: [
    {
      name: "CodeWindow",
      extends: 'React.ComponentProps<"div"> (salvo title)',
      props: [
        { name: "lines", type: "string[]", required: true },
        { name: "title", type: "string", default: '"cristian / workspace"' },
        { name: "files", type: "string[]", default: "[]", description: "Pestañas de archivo." },
        { name: "activeFile / defaultFile", type: "string" },
        { name: "onFileChange", type: "(file: string) => void" },
        { name: "caret", type: "boolean", description: "Cursor parpadeante al final." },
        { name: "statusLeft / statusRight", type: "string", description: "Textos de la barra de estado." },
        { name: "aside", type: "React.ReactNode", description: "Panel lateral derecho opcional." },
      ],
    },
  ],
})
