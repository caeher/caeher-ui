import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/sheet.tsx"],
  links: [SHADCN("sheet"), RADIX("dialog")],
  imports: ["Sheet", "SheetTrigger", "SheetContent", "SheetHeader", "SheetTitle", "SheetDescription", "SheetFooter", "SheetClose"],
  anatomy: `
<Sheet>
  <SheetTrigger />
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle />
      <SheetDescription />
    </SheetHeader>
    <SheetFooter>
      <SheetClose />
    </SheetFooter>
  </SheetContent>
</Sheet>`,
  examples: [
    { id: "basic", title: "Panel lateral" },
    { id: "sides", title: "Lados", description: "`side` en `SheetContent` elige el borde desde el que entra." },
  ],
  api: [
    { name: "Sheet", extends: "Dialog.Root de Radix", props: [{ name: "open / onOpenChange", type: "boolean / (open: boolean) => void" }] },
    {
      name: "SheetContent",
      extends: "Dialog.Content de Radix",
      props: [
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"right"' },
        { name: "showCloseButton", type: "boolean", default: "true" },
      ],
    },
    { name: "SheetHeader / SheetFooter", extends: 'React.ComponentProps<"div">' },
    { name: "SheetClose", extends: "Dialog.Close de Radix" },
  ],
})
