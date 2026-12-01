import { AS_CHILD, defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/item.tsx"],
  links: [SHADCN("item")],
  imports: ["Item", "ItemMedia", "ItemContent", "ItemTitle", "ItemDescription", "ItemActions", "ItemGroup", "ItemSeparator"],
  anatomy: `
<ItemGroup>
  <Item variant="outline">
    <ItemHeader />
    <ItemMedia variant="icon" />
    <ItemContent>
      <ItemTitle />
      <ItemDescription />
    </ItemContent>
    <ItemActions />
    <ItemFooter />
  </Item>
  <ItemSeparator />
</ItemGroup>`,
  examples: [
    { id: "variants", title: "Variantes" },
    { id: "group", title: "Lista agrupada", description: "Con `asChild` un `Item` puede ser un enlace completo." },
  ],
  api: [
    {
      name: "Item",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "variant", type: '"default" | "outline" | "muted"', default: '"default"' },
        { name: "size", type: '"default" | "sm"', default: '"default"' },
        AS_CHILD,
      ],
    },
    { name: "ItemMedia", extends: 'React.ComponentProps<"div">', props: [{ name: "variant", type: '"default" | "icon" | "image"', default: '"default"' }] },
    { name: "ItemContent / ItemTitle / ItemDescription", extends: 'React.ComponentProps<"div">' },
    { name: "ItemActions", extends: 'React.ComponentProps<"div">', description: "Acciones alineadas a la derecha." },
    { name: "ItemHeader / ItemFooter", extends: 'React.ComponentProps<"div">', description: "Filas a todo el ancho encima o debajo." },
    { name: "ItemGroup", extends: 'React.ComponentProps<"div">', description: 'Lista con `role="list"`.' },
    { name: "ItemSeparator", extends: "Separator" },
  ],
})
