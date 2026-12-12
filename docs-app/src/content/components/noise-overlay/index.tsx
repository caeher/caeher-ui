import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/effects.tsx", "src/styles/theme.css"],
  imports: ["NoiseOverlay"],
  anatomy: `// Como capa dentro de un contenedor
<Card className="fx-surface">
  <NoiseOverlay layer="under" opacity={0.2} />
  <CardContent>…</CardContent>
</Card>

// Como clase, sin añadir elementos
<Button className="fx-noise">Enviar</Button>

// Sobre toda la ventana
<NoiseOverlay fixed opacity={0.08} />`,
  examples: [
    { id: "basic", title: "Capa en una tarjeta", description: "`under` deja el texto limpio; `over` cubre también el contenido." },
    {
      id: "class-name",
      title: "Clase fx-noise",
      description: "Para componentes ya hechos. Se ajusta con `--noise-opacity` y `--noise-size`; `fx-noise-animated` mueve el grano.",
    },
    { id: "animated", title: "Grano animado", description: "`animated` imita la película; `size` controla la finura." },
  ],
  notes: [
    "El contenedor necesita `fx-surface` (posición relativa y contexto de apilamiento propio). Respeta la posición de componentes `fixed` o `absolute`, como `DialogContent`.",
    "`fx-noise` usa `::after`: no funciona en elementos sin contenido (`<input>`, `<img>`) ni en componentes que ya usan ese pseudoelemento. En esos casos envuélvelos y usa `NoiseOverlay`.",
    "Es decorativo: lleva `aria-hidden`, no captura el puntero y la animación se detiene con `prefers-reduced-motion`.",
    "Sobre texto usa `layer=\"under\"` o una opacidad baja para no perder contraste.",
  ],
  api: [
    {
      name: "NoiseOverlay",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "opacity", type: "number", default: "0.12", description: "Intensidad del grano, de 0 a 1." },
        { name: "size", type: "number", default: "200", description: "Lado del mosaico en px: menor = grano más fino." },
        { name: "animated", type: "boolean", default: "false", description: "Grano en movimiento." },
        { name: "layer", type: '"over" | "under"', default: '"over"', description: "Encima del contenido o entre el fondo y el contenido." },
        { name: "fixed", type: "boolean", default: "false", description: "Cubre toda la ventana." },
        { name: "blend", type: "MixBlendMode", description: "Modo de mezcla CSS, p. ej. `overlay` o `soft-light`." },
      ],
    },
  ],
})
