import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/icon.tsx", "src/components/caeher/icon-set.ts"],
  imports: ["Icon", "ICON_NAMES"],
  anatomy: `<Icon name="briefcase" size={18} />`,
  examples: [
    { id: "set", title: "Set base", description: "Los 35 íconos de línea del set base (grilla 24, trazo 1.6, `currentColor`)." },
    { id: "sizes", title: "Tamaño, trazo y color", description: "`size` en px, `stroke` para el grosor y el color sale de `currentColor`." },
  ],
  api: [
    {
      name: "Icon",
      extends: 'React.SVGProps<SVGSVGElement>',
      props: [
        { name: "name", type: "string", description: "Uno de `ICON_NAMES` o un nombre registrado con `IconProvider`; si no existe no se renderiza nada." },
        { name: "icon", type: "IconDefinition", description: "Definición directa (trazos SVG o un componente como los de lucide-react). Tiene prioridad sobre `name`." },
        { name: "size", type: "number", default: "18" },
        { name: "stroke", type: "number", default: "1.6" },
        { name: "aria-label", type: "string", description: "Si lo pasas, el ícono se anuncia como imagen; si no, queda oculto a lectores de pantalla." },
      ],
    },
    {
      name: "IconProvider",
      props: [
        { name: "icons", type: "Record<string, IconDefinition>", required: true, description: "Íconos propios por nombre. Se suman al set base y sobrescriben los nombres repetidos; usa una referencia estable." },
      ],
    },
    { name: "useIconNames", description: "Nombres disponibles en este punto: el set base más los registrados." },
    { name: "ICON_NAMES", description: "Lista de nombres del set base." },
  ],
  notes: [
    "El set base son 35 íconos; para ampliarlo envuelve tu app en `<IconProvider icons={{ rocket: [\"M…\"], search: Search }} />`, con trazos SVG en grilla 24 o componentes de lucide-react.",
    "También puedes pasar una definición suelta con `<Icon icon={Search} />` sin registrar nada.",
  ],
})
