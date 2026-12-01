import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/tabs.tsx"],
  links: [SHADCN("tabs"), RADIX("tabs")],
  imports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
  anatomy: `
<Tabs defaultValue="a">
  <TabsList variant="default">
    <TabsTrigger value="a" />
  </TabsList>
  <TabsContent value="a" />
</Tabs>`,
  examples: [
    { id: "basic", title: "Pestañas" },
    { id: "line", title: "Variante line", description: '`variant="line"` en `TabsList` para pestañas subrayadas.' },
    { id: "vertical", title: "Vertical" },
  ],
  api: [
    {
      name: "Tabs",
      extends: "Tabs.Root de Radix",
      props: [
        { name: "value / defaultValue", type: "string" },
        { name: "onValueChange", type: "(value: string) => void" },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' },
        { name: "activationMode", type: '"automatic" | "manual"', default: '"automatic"' },
      ],
    },
    { name: "TabsList", extends: "Tabs.List de Radix", props: [{ name: "variant", type: '"default" | "line"', default: '"default"' }] },
    { name: "TabsTrigger", extends: "Tabs.Trigger de Radix", props: [{ name: "value", type: "string", required: true }, { name: "disabled", type: "boolean" }] },
    { name: "TabsContent", extends: "Tabs.Content de Radix", props: [{ name: "value", type: "string", required: true }] },
    { name: "tabsListVariants", description: "Función `cva` de las variantes de `TabsList`." },
  ],
})
