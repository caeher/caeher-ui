import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/menubar.tsx"],
  links: [SHADCN("menubar"), RADIX("menubar")],
  imports: [
    "Menubar",
    "MenubarMenu",
    "MenubarTrigger",
    "MenubarContent",
    "MenubarItem",
    "MenubarCheckboxItem",
    "MenubarSeparator",
    "MenubarShortcut",
  ],
  anatomy: `
<Menubar>
  <MenubarMenu>
    <MenubarTrigger />
    <MenubarContent>
      <MenubarItem>
        <MenubarShortcut />
      </MenubarItem>
      <MenubarSeparator />
      <MenubarCheckboxItem />
      <MenubarSub>
        <MenubarSubTrigger />
        <MenubarSubContent />
      </MenubarSub>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
  examples: [{ id: "basic", title: "Barra de menús", description: "Con un menú abierto, las flechas ← → saltan entre menús." }],
  api: [
    { name: "Menubar", extends: "Menubar.Root de Radix", props: [{ name: "value / onValueChange", type: "string / (value: string) => void", description: "Menú abierto." }] },
    { name: "MenubarMenu", extends: "Menubar.Menu de Radix" },
    {
      name: "MenubarItem",
      extends: "Menubar.Item de Radix",
      props: [
        { name: "variant", type: '"default" | "destructive"', default: '"default"' },
        { name: "inset", type: "boolean" },
      ],
    },
    { name: "MenubarCheckboxItem / MenubarRadioItem", description: "Mismo uso que en `DropdownMenu`." },
  ],
})
