import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/alert.tsx"],
  links: [SHADCN("alert")],
  imports: ["Alert", "AlertTitle", "AlertDescription"],
  anatomy: `
<Alert variant="default">
  <Icon />
  <AlertTitle />
  <AlertDescription />
</Alert>`,
  examples: [
    { id: "variants", title: "Variantes", description: "La variante colorea el icono; el fondo se mantiene neutro." },
    { id: "without-icon", title: "Sin icono" },
  ],
  api: [
    {
      name: "Alert",
      extends: 'React.ComponentProps<"div">',
      description: 'Se renderiza con `role="alert"`.',
      props: [{ name: "variant", type: '"default" | "info" | "success" | "warning" | "destructive"', default: '"default"' }],
    },
    { name: "AlertTitle", extends: 'React.ComponentProps<"div">' },
    { name: "AlertDescription", extends: 'React.ComponentProps<"div">' },
  ],
})
