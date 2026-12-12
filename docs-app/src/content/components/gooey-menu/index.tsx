import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/gooey-menu.tsx"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/gooey-menu" }],
  imports: ["GooeyMenu", "type GooeyMenuItem"],
  anatomy: `<GooeyMenu items={[{ label, icon, onSelect }]} direction="up" />`,
  examples: [
    { id: "basic", title: "Acciones flotantes", description: "Las acciones se separan del botón como gotas.", minHeight: 320 },
    { id: "direction", title: "Dirección", description: "`direction` acepta `up`, `down`, `left` y `right`." },
  ],
  notes: ["El botón anuncia si está abierto. Escape cierra y devuelve el foco; con el menú cerrado, las acciones no se pueden enfocar.", "Reserva espacio en la dirección en que se abre: las acciones flotan sobre el contenido."],
  api: [
    {
      name: "GooeyMenu",
      props: [
        { name: "items", type: "GooeyMenuItem[]", required: true, description: "`{ label, icon, onSelect?, href? }`. Con `href` se muestra como enlace." },
        { name: "label", type: "string", default: '"Acciones"' },
        { name: "icon", type: "React.ReactNode", description: "Gira 45° al abrir." },
        { name: "direction", type: '"up" | "down" | "left" | "right"', default: '"up"' },
        { name: "distance", type: "number", default: "60" },
        { name: "open / defaultOpen", type: "boolean", default: "false" },
        { name: "onOpenChange", type: "(open: boolean) => void" },
      ],
    },
  ],
})
