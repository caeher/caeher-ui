import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/drawer.tsx"],
  links: [SHADCN("drawer"), { label: "Vaul", href: "https://vaul.emilkowal.ski/api" }],
  imports: ["Drawer", "DrawerTrigger", "DrawerContent", "DrawerHeader", "DrawerTitle", "DrawerDescription", "DrawerFooter", "DrawerClose"],
  anatomy: `
<Drawer direction="bottom">
  <DrawerTrigger />
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle />
      <DrawerDescription />
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose />
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
  examples: [
    { id: "basic", title: "Desde abajo", description: "Se puede cerrar arrastrando hacia abajo." },
    { id: "right", title: "Desde la derecha" },
  ],
  api: [
    {
      name: "Drawer",
      extends: "Drawer.Root de Vaul",
      props: [
        { name: "direction", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"' },
        { name: "open / onOpenChange", type: "boolean / (open: boolean) => void" },
        { name: "snapPoints", type: "(number | string)[]", description: "Alturas intermedias en las que se detiene." },
        { name: "dismissible", type: "boolean", default: "true" },
      ],
    },
    { name: "DrawerContent", extends: "Drawer.Content de Vaul", description: "Muestra el asa de arrastre cuando abre desde abajo." },
    { name: "DrawerHeader / DrawerFooter", extends: 'React.ComponentProps<"div">' },
    { name: "DrawerClose", extends: "Drawer.Close de Vaul", description: "Admite `asChild`." },
  ],
})
