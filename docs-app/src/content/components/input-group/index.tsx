import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/input-group.tsx"],
  links: [SHADCN("input-group")],
  imports: ["InputGroup", "InputGroupAddon", "InputGroupInput", "InputGroupText", "InputGroupButton", "InputGroupTextarea"],
  anatomy: `
<InputGroup>
  <InputGroupInput />
  <InputGroupAddon align="inline-start">
    <InputGroupText />
    <InputGroupButton />
  </InputGroupAddon>
</InputGroup>`,
  examples: [
    { id: "basic", title: "Iconos, texto y botones" },
    { id: "textarea", title: "Con textarea", description: '`align="block-end"` coloca el addon bajo el texto.' },
  ],
  api: [
    { name: "InputGroup", extends: 'React.ComponentProps<"div">', description: "Contenedor con el borde y el foco del campo." },
    {
      name: "InputGroupAddon",
      extends: 'React.ComponentProps<"div">',
      props: [{ name: "align", type: '"inline-start" | "inline-end" | "block-start" | "block-end"', default: '"inline-start"' }],
    },
    {
      name: "InputGroupButton",
      extends: "Button (salvo `size`)",
      props: [
        { name: "size", type: '"xs" | "sm" | "icon-xs" | "icon-sm"', default: '"xs"' },
        { name: "variant", type: 'ButtonProps["variant"]', default: '"ghost"' },
      ],
    },
    { name: "InputGroupText", extends: 'React.ComponentProps<"span">' },
    { name: "InputGroupInput / InputGroupTextarea", extends: "input / textarea", description: "Sin borde propio: lo pone el grupo." },
  ],
})
