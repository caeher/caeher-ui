import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/dropdown-menu.tsx"],
  links: [SHADCN("dropdown-menu"), RADIX("dropdown-menu")],
  imports: [
    "DropdownMenu",
    "DropdownMenuTrigger",
    "DropdownMenuContent",
    "DropdownMenuLabel",
    "DropdownMenuGroup",
    "DropdownMenuItem",
    "DropdownMenuCheckboxItem",
    "DropdownMenuRadioGroup",
    "DropdownMenuRadioItem",
    "DropdownMenuSeparator",
    "DropdownMenuShortcut",
    "DropdownMenuSub",
    "DropdownMenuSubTrigger",
    "DropdownMenuSubContent",
  ],
  anatomy: `
<DropdownMenu>
  <DropdownMenuTrigger />
  <DropdownMenuContent>
    <DropdownMenuLabel />
    <DropdownMenuGroup>
      <DropdownMenuItem>
        <DropdownMenuShortcut />
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuCheckboxItem />
    <DropdownMenuRadioGroup>
      <DropdownMenuRadioItem />
    </DropdownMenuRadioGroup>
    <DropdownMenuSub>
      <DropdownMenuSubTrigger />
      <DropdownMenuSubContent />
    </DropdownMenuSub>
  </DropdownMenuContent>
</DropdownMenu>`,
  examples: [
    { id: "basic", title: "Menú de cuenta" },
    { id: "checkboxes", title: "Casillas y radio", description: "Estado controlado con `checked` y `value`." },
  ],
  api: [
    {
      name: "DropdownMenu",
      extends: "DropdownMenu.Root de Radix",
      props: [
        { name: "open / onOpenChange", type: "boolean / (open: boolean) => void" },
        { name: "modal", type: "boolean", default: "true" },
      ],
    },
    {
      name: "DropdownMenuContent",
      extends: "DropdownMenu.Content de Radix",
      props: [
        { name: "align", type: '"start" | "center" | "end"', default: '"center"' },
        { name: "sideOffset", type: "number", default: "4" },
      ],
    },
    {
      name: "DropdownMenuItem",
      extends: "DropdownMenu.Item de Radix",
      props: [
        { name: "variant", type: '"default" | "destructive"', default: '"default"' },
        { name: "inset", type: "boolean" },
        { name: "onSelect", type: "(event: Event) => void" },
      ],
    },
    { name: "DropdownMenuCheckboxItem", extends: "DropdownMenu.CheckboxItem de Radix", props: [{ name: "checked", type: "boolean" }, { name: "onCheckedChange", type: "(checked: boolean) => void" }] },
    { name: "DropdownMenuRadioGroup", extends: "DropdownMenu.RadioGroup de Radix", props: [{ name: "value", type: "string" }, { name: "onValueChange", type: "(value: string) => void" }] },
    { name: "DropdownMenuLabel", props: [{ name: "inset", type: "boolean" }] },
  ],
})
