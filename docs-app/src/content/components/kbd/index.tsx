import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/kbd.tsx"],
  links: [SHADCN("kbd")],
  imports: ["Kbd", "KbdGroup"],
  anatomy: `
<KbdGroup>
  <Kbd />
  <Kbd />
</KbdGroup>`,
  examples: [{ id: "basic", title: "Teclas y atajos" }],
  api: [
    { name: "Kbd", extends: 'React.ComponentProps<"kbd">' },
    { name: "KbdGroup", extends: 'React.ComponentProps<"div">', description: "Agrupa las teclas de un atajo." },
  ],
})
