import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/effects.tsx"],
  imports: ["WaveBackground", "NoiseOverlay"],
  anatomy: `<section className="fx-surface">
  <WaveBackground colors="caeher" edges="both" />
  <NoiseOverlay layer="under" />
  <h1>…</h1>
</section>`,
  examples: [
    { id: "basic", title: "Ondas con grano", description: "Combinado con `NoiseOverlay`; el contenido queda en el centro, donde las ondas se desvanecen." },
    { id: "palettes", title: "Paletas", description: "`caeher` sigue los tokens del tema. También acepta tres colores CSS: borde, medio y núcleo." },
    { id: "card", title: "En una tarjeta", description: "`edges` limita las ondas a un borde e `intensity` las suaviza." },
  ],
  notes: [
    "El contenedor necesita `fx-surface`; hereda su radio de borde.",
    "Solo usa WebGL mientras está en pantalla. Si no está disponible, muestra un degradado CSS estático.",
    "Con `prefers-reduced-motion` o `speed={0}` dibuja un único fotograma.",
    "Es decorativo (`aria-hidden`). Comprueba el contraste si colocas texto cerca de los bordes.",
  ],
  api: [
    {
      name: "WaveBackground",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "colors", type: "WavePalette | WaveColors", default: '"caeher"', description: "`caeher`, `aurora`, `ocean`, `sunset` o `[borde, medio, núcleo]` en cualquier color CSS, incluido `var(--token)`." },
        { name: "speed", type: "number", default: "0.15", description: "Ondas por segundo; 0 deja un fotograma fijo y un valor negativo invierte el sentido." },
        { name: "bands", type: "number", default: "3", description: "Número de ondas entre el centro y el borde." },
        { name: "intensity", type: "number", default: "0.9", description: "Opacidad máxima, de 0 a 1." },
        { name: "edges", type: '"both" | "top" | "bottom"', default: '"both"', description: "Bordes desde los que se ven las ondas." },
        { name: "layer", type: '"over" | "under"', default: '"under"', description: "Encima del contenido o entre el fondo y el contenido." },
      ],
    },
  ],
})
