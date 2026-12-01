import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/collapsible.tsx"],
  links: [SHADCN("collapsible"), RADIX("collapsible")],
  imports: ["Collapsible", "CollapsibleTrigger", "CollapsibleContent"],
  anatomy: `
<Collapsible>
  <CollapsibleTrigger />
  <CollapsibleContent />
</Collapsible>`,
  examples: [{ id: "basic", title: "Controlado" }],
  api: [
    {
      name: "Collapsible",
      extends: "Collapsible.Root de Radix",
      props: [
        { name: "open / defaultOpen", type: "boolean" },
        { name: "onOpenChange", type: "(open: boolean) => void" },
        { name: "disabled", type: "boolean" },
      ],
    },
    { name: "CollapsibleTrigger", extends: "Collapsible.Trigger de Radix", description: "Admite `asChild`." },
    { name: "CollapsibleContent", extends: "Collapsible.Content de Radix" },
  ],
})
