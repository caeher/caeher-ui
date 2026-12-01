import { AS_CHILD, defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/button.tsx"],
  links: [SHADCN("button"), RADIX("slot")],
  imports: ["Button"],
  anatomy: `
<Button variant="default" size="default" shape="pill">
  <Icon />
  Texto
</Button>`,
  examples: [
    { id: "variants", title: "Variantes", description: "`default` para la acción principal; el resto para acciones secundarias, discretas o destructivas." },
    { id: "sizes", title: "Tamaños y formas", description: "Tamaños de `xs` a `lg`, tamaños de icono y forma `pill` (por defecto) o `rounded`." },
    { id: "with-icon", title: "Con icono y carga" },
    { id: "as-child", title: "Como enlace", description: "Con `asChild` el estilo se aplica al hijo, p. ej. un `<a>` o el `Link` del router." },
  ],
  api: [
    {
      name: "Button",
      extends: 'React.ComponentProps<"button">',
      props: [
        {
          name: "variant",
          type: '"default" | "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link"',
          default: '"default"',
          description: "`primary` es un alias de `default`.",
        },
        {
          name: "size",
          type: '"default" | "md" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"',
          default: '"default"',
        },
        { name: "shape", type: '"pill" | "rounded"', default: '"pill"' },
        AS_CHILD,
      ],
    },
    { name: "buttonVariants", description: "Función `cva` con las mismas variantes, para aplicar el estilo de botón a otros elementos." },
  ],
})
