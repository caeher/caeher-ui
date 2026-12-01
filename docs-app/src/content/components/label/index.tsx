import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/label.tsx"],
  links: [SHADCN("label"), RADIX("label")],
  imports: ["Label"],
  anatomy: `<Label htmlFor="id" />`,
  examples: [{ id: "basic", title: "Asociada a un control", description: "Pulsar la etiqueta enfoca o activa su control." }],
  api: [{ name: "Label", extends: "Label.Root de Radix", props: [{ name: "htmlFor", type: "string", description: "`id` del control asociado." }] }],
})
