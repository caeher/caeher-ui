import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/accordion.tsx"],
  links: [SHADCN("accordion"), RADIX("accordion")],
  imports: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"],
  anatomy: `
<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger />
    <AccordionContent />
  </AccordionItem>
</Accordion>`,
  examples: [
    { id: "single", title: "Uno a la vez", description: '`type="single"` con `collapsible` permite cerrar el elemento abierto.' },
    { id: "multiple", title: "Varios abiertos", description: '`type="multiple"` mantiene abiertos varios elementos; `defaultValue` recibe un array.' },
  ],
  api: [
    {
      name: "Accordion",
      extends: "Accordion.Root de Radix",
      props: [
        { name: "type", type: '"single" | "multiple"', required: true },
        { name: "collapsible", type: "boolean", default: "false", description: "Solo con `single`: permite cerrar el abierto." },
        { name: "value / defaultValue", type: "string | string[]", description: "Elemento(s) abierto(s)." },
        { name: "onValueChange", type: "(value: string | string[]) => void" },
      ],
    },
    {
      name: "AccordionItem",
      extends: "Accordion.Item de Radix",
      props: [
        { name: "value", type: "string", required: true },
        { name: "disabled", type: "boolean" },
      ],
    },
    { name: "AccordionTrigger", description: "Botón de cabecera con chevron animado." },
    { name: "AccordionContent", description: "Contenido con animación de altura." },
  ],
})
