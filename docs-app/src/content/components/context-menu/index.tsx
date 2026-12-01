import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/context-menu.tsx"],
  links: [SHADCN("context-menu"), RADIX("context-menu")],
  imports: [
    "ContextMenu",
    "ContextMenuTrigger",
    "ContextMenuContent",
    "ContextMenuItem",
    "ContextMenuCheckboxItem",
    "ContextMenuLabel",
    "ContextMenuSeparator",
    "ContextMenuShortcut",
    "ContextMenuSub",
    "ContextMenuSubTrigger",
    "ContextMenuSubContent",
  ],
  anatomy: `
<ContextMenu>
  <ContextMenuTrigger />
  <ContextMenuContent>
    <ContextMenuLabel />
    <ContextMenuItem>
      <ContextMenuShortcut />
    </ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger />
      <ContextMenuSubContent />
    </ContextMenuSub>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem />
    <ContextMenuRadioGroup>
      <ContextMenuRadioItem />
    </ContextMenuRadioGroup>
  </ContextMenuContent>
</ContextMenu>`,
  examples: [{ id: "basic", title: "Menú contextual", description: "Haz clic derecho (o mantén pulsado en táctil) sobre la zona." }],
  api: [
    { name: "ContextMenu", extends: "ContextMenu.Root de Radix", props: [{ name: "onOpenChange", type: "(open: boolean) => void" }, { name: "modal", type: "boolean", default: "true" }] },
    { name: "ContextMenuTrigger", extends: "ContextMenu.Trigger de Radix", description: "Zona que escucha el clic derecho." },
    {
      name: "ContextMenuItem",
      extends: "ContextMenu.Item de Radix",
      props: [
        { name: "inset", type: "boolean", description: "Sangría para alinear con items que tienen indicador." },
        { name: "variant", type: '"default" | "destructive"', default: '"default"' },
        { name: "onSelect", type: "(event: Event) => void" },
      ],
    },
    { name: "ContextMenuCheckboxItem", extends: "ContextMenu.CheckboxItem de Radix", props: [{ name: "checked", type: "boolean" }, { name: "onCheckedChange", type: "(checked: boolean) => void" }] },
    { name: "ContextMenuShortcut", extends: 'React.ComponentProps<"span">' },
  ],
})
