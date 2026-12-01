import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/resizable.tsx"],
  links: [SHADCN("resizable"), { label: "react-resizable-panels", href: "https://github.com/bvaughn/react-resizable-panels" }],
  imports: ["ResizablePanelGroup", "ResizablePanel", "ResizableHandle"],
  anatomy: `
<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel />
  <ResizableHandle withHandle />
  <ResizablePanel />
</ResizablePanelGroup>`,
  examples: [
    { id: "basic", title: "Horizontal y anidado" },
    { id: "vertical", title: "Vertical" },
  ],
  notes: ["Las asas se pueden enfocar con Tab y mover con las flechas del teclado."],
  api: [
    {
      name: "ResizablePanelGroup",
      extends: "Group de react-resizable-panels",
      props: [{ name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' }],
    },
    {
      name: "ResizablePanel",
      extends: "Panel de react-resizable-panels",
      props: [
        { name: "defaultSize", type: "number | string", description: "Tamaño inicial (porcentaje)." },
        { name: "minSize / maxSize", type: "number | string" },
        { name: "collapsible", type: "boolean" },
      ],
    },
    {
      name: "ResizableHandle",
      extends: "Separator de react-resizable-panels",
      props: [{ name: "withHandle", type: "boolean", default: "false", description: "Muestra el asa visible." }],
    },
  ],
})
