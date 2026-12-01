import { AS_CHILD, defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/badge.tsx"],
  links: [SHADCN("badge"), RADIX("slot")],
  imports: ["Badge"],
  anatomy: `
<Badge variant="default">
  <Icon />
  Texto
</Badge>`,
  examples: [
    {
      id: "variants",
      title: "Variantes",
      description:
        "`gold` es el acento del sistema: úsalo en una sola etiqueta por zona. `pill` y `mono` sirven para nombres de paquete y metadatos técnicos.",
    },
    { id: "with-icon", title: "Con icono y como enlace" },
  ],
  api: [
    {
      name: "Badge",
      extends: 'React.ComponentProps<"span">',
      props: [
        {
          name: "variant",
          type: '"default" | "secondary" | "outline" | "solid" | "gold" | "pill" | "mono" | "destructive" | "ghost" | "link"',
          default: '"default"',
        },
        AS_CHILD,
      ],
    },
    { name: "badgeVariants", description: "Función `cva` para aplicar el estilo de badge a otros elementos." },
  ],
})
