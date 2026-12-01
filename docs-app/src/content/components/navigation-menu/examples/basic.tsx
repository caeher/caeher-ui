import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@caeher/ui"

const components = [
  { title: "Dialog", href: "#", description: "Ventana modal para confirmaciones y formularios." },
  { title: "Tabs", href: "#", description: "Pestañas para alternar entre vistas." },
  { title: "Tooltip", href: "#", description: "Ayuda contextual al pasar el cursor." },
  { title: "Toast", href: "#", description: "Notificaciones efímeras." },
]

export default function NavigationMenuBasic() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Empezar</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-1 p-1">
              <li>
                <NavigationMenuLink href="#">
                  <span className="text-sm text-foreground">Introducción</span>
                  <span className="text-xs text-muted-foreground">Qué es Caeher UI.</span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href="#">
                  <span className="text-sm text-foreground">Instalación</span>
                  <span className="text-xs text-muted-foreground">Paquete y estilos.</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Componentes</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[420px] grid-cols-2 gap-1 p-1">
              {components.map((c) => (
                <li key={c.title}>
                  <NavigationMenuLink href={c.href}>
                    <span className="text-sm text-foreground">{c.title}</span>
                    <span className="text-xs text-muted-foreground">{c.description}</span>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            Changelog
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
