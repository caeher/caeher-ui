import { FileText, Home, Inbox, Settings } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  Wordmark,
} from "@caeher/ui"

const items = [
  { title: "Inicio", icon: Home, active: true },
  { title: "Bandeja", icon: Inbox, badge: "12" },
  { title: "Documentos", icon: FileText },
]

export default function SidebarBasic() {
  return (
    <SidebarProvider className="min-h-0 w-full max-w-xl overflow-hidden rounded-lg border border-border-card">
      <Sidebar collapsible="none" className="h-[380px] border-r">
        <SidebarHeader className="px-4 py-3">
          <Wordmark href="#" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton isActive={item.active}>
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                    {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Settings />
                <span>Ajustes</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <div className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">Contenido</div>
    </SidebarProvider>
  )
}
