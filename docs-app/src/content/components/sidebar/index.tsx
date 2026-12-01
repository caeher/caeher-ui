import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/sidebar.tsx"],
  links: [SHADCN("sidebar")],
  imports: [
    "SidebarProvider",
    "Sidebar",
    "SidebarHeader",
    "SidebarContent",
    "SidebarGroup",
    "SidebarGroupLabel",
    "SidebarMenu",
    "SidebarMenuItem",
    "SidebarMenuButton",
    "SidebarFooter",
    "SidebarInset",
    "SidebarTrigger",
  ],
  anatomy: `
<SidebarProvider>
  <Sidebar collapsible="icon">
    <SidebarHeader />
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel />
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton />
              <SidebarMenuBadge />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter />
    <SidebarRail />
  </Sidebar>
  <SidebarInset>
    <SidebarTrigger />
  </SidebarInset>
</SidebarProvider>`,
  examples: [
    {
      id: "basic",
      title: "Barra lateral",
      description:
        'En una app, `Sidebar` es fija a la ventana; aquí se usa `collapsible="none"` para mostrarla dentro del ejemplo. En móvil se convierte en un `Sheet`.',
    },
  ],
  notes: [
    "`SidebarProvider` guarda el estado abierto/cerrado en la cookie `sidebar_state` y lo alterna con Ctrl/⌘ + B.",
    "`useSidebar()` expone `state`, `open`, `setOpen`, `isMobile` y `toggleSidebar` dentro del provider.",
  ],
  api: [
    {
      name: "SidebarProvider",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "defaultOpen", type: "boolean", default: "true" },
        { name: "open / onOpenChange", type: "boolean / (open: boolean) => void" },
      ],
    },
    {
      name: "Sidebar",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "side", type: '"left" | "right"', default: '"left"' },
        { name: "variant", type: '"sidebar" | "floating" | "inset"', default: '"sidebar"' },
        { name: "collapsible", type: '"offcanvas" | "icon" | "none"', default: '"offcanvas"' },
      ],
    },
    {
      name: "SidebarMenuButton",
      extends: 'React.ComponentProps<"button">',
      props: [
        { name: "isActive", type: "boolean", default: "false" },
        { name: "variant", type: '"default" | "outline"', default: '"default"' },
        { name: "size", type: '"default" | "sm" | "lg"', default: '"default"' },
        { name: "tooltip", type: "string | TooltipContentProps", description: "Se muestra cuando la barra está plegada a iconos." },
        { name: "asChild", type: "boolean", default: "false" },
      ],
    },
    { name: "SidebarTrigger", extends: "Button", description: "Alterna la barra." },
    { name: "SidebarInset", extends: 'React.ComponentProps<"main">', description: 'Contenido principal junto a la barra (con `variant="inset"`).' },
    { name: "useSidebar", description: "Hook con el estado de la barra; lanza un error fuera de `SidebarProvider`." },
  ],
})
