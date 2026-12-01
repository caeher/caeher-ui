import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/navigation-menu.tsx"],
  links: [SHADCN("navigation-menu"), RADIX("navigation-menu")],
  imports: [
    "NavigationMenu",
    "NavigationMenuList",
    "NavigationMenuItem",
    "NavigationMenuTrigger",
    "NavigationMenuContent",
    "NavigationMenuLink",
    "navigationMenuTriggerStyle",
  ],
  anatomy: `
<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger />
      <NavigationMenuContent>
        <NavigationMenuLink />
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink />
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
  examples: [{ id: "basic", title: "Navegación del sitio", minHeight: 320, previewClassName: "items-start" }],
  api: [
    {
      name: "NavigationMenu",
      extends: "NavigationMenu.Root de Radix",
      props: [
        { name: "viewport", type: "boolean", default: "true", description: "`false` posiciona cada panel bajo su trigger en lugar de en un viewport común." },
        { name: "value / onValueChange", type: "string / (value: string) => void" },
      ],
    },
    { name: "NavigationMenuTrigger", extends: "NavigationMenu.Trigger de Radix" },
    { name: "NavigationMenuContent", extends: "NavigationMenu.Content de Radix" },
    { name: "NavigationMenuLink", extends: "NavigationMenu.Link de Radix", props: [{ name: "active", type: "boolean" }, { name: "asChild", type: "boolean", description: "Para usar el `Link` de tu router." }] },
    { name: "navigationMenuTriggerStyle", description: "Clases del trigger para enlaces sin panel." },
  ],
})
