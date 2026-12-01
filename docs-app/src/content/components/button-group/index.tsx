import { AS_CHILD, defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/button-group.tsx"],
  links: [SHADCN("button-group")],
  imports: ["ButtonGroup", "ButtonGroupText", "ButtonGroupSeparator"],
  anatomy: `
<ButtonGroup orientation="horizontal">
  <Button />
  <ButtonGroupSeparator />
  <ButtonGroupText />
  <Button />
</ButtonGroup>`,
  examples: [
    { id: "basic", title: "Grupo horizontal" },
    { id: "with-input", title: "Con texto e input", description: "Combina `ButtonGroupText` e `Input` dentro del grupo." },
    { id: "vertical", title: "Vertical" },
  ],
  api: [
    {
      name: "ButtonGroup",
      extends: 'React.ComponentProps<"div">',
      description: 'Se renderiza con `role="group"`; añade `aria-label` para describir el grupo.',
      props: [{ name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"' }],
    },
    { name: "ButtonGroupText", extends: 'React.ComponentProps<"div">', props: [AS_CHILD] },
    { name: "ButtonGroupSeparator", extends: "Separator", props: [{ name: "orientation", type: '"horizontal" | "vertical"', default: '"vertical"' }] },
  ],
})
