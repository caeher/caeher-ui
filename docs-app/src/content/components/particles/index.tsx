import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/particles.tsx", "src/lib/particle-shapes.ts"],
  imports: ["Particles", "textShape", "curveShape", "implicitShape", "pathShape", "imageShape", "drawShape", "pointsShape"],
  anatomy: `// La figura se crea fuera del componente (o con useMemo)
const shape = textShape("E = mc²")

<Particles shape={shape} className="h-80" aria-label="E = mc²" />`,
  examples: [
    { id: "octopus", title: "Dibujo libre", description: "`drawShape` usa la API de canvas. Pasa el cursor: las partículas lo rodean." },
    {
      id: "math",
      title: "Curvas matemáticas",
      description: "`implicitShape` para ecuaciones `f(x, y) = 0` y `curveShape` para paramétricas. Al cambiar `shape` se transforman.",
    },
    { id: "snail", title: "Caracol", description: "Un nautilo con una sola `curveShape`: espiral logarítmica y tabiques, separados al devolver `null`." },
    { id: "chemistry", title: "Química", description: "Fórmulas con `textShape` y estructuras moleculares con `drawShape`." },
    { id: "icon", title: "Paths SVG", description: "`pathShape` rellena o traza cualquier atributo `d`." },
  ],
  notes: [
    "Una figura es una función `(count) => [x0, y0, x1, y1, …]`, síncrona o asíncrona: puedes escribir las tuyas. Las unidades son libres porque el componente las encuadra.",
    "Crea la figura fuera del componente o con `useMemo`; si se crea en cada render, se recalcula cada vez.",
    "`curveShape` e `implicitShape` usan la `y` hacia arriba, como en matemáticas; el resto, hacia abajo, como en pantalla.",
    "`imageShape` usa la transparencia: una foto opaca se verá como un rectángulo. Las imágenes de otro dominio necesitan CORS.",
    "Con `aria-label` se expone como imagen; sin él es decorativo. Con `prefers-reduced-motion` muestra la figura quieta, y fuera de pantalla se detiene.",
    "Las partículas se calculan en la CPU: sube `count` con moderación si hay varias figuras a la vez.",
  ],
  api: [
    {
      name: "Particles",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "shape", type: "ParticleShape", required: true, description: "Figura que forman las partículas." },
        { name: "count", type: "number", default: "4000", description: "Número de partículas." },
        { name: "size", type: "number", default: "1.5", description: "Lado de cada partícula en px." },
        { name: "color", type: "string", default: '"currentColor"', description: "Color CSS; admite `var(--token)`." },
        { name: "accentColor", type: "string", default: '"var(--primary)"', description: "Color de las que rodean al cursor." },
        { name: "radius", type: "number", default: "60", description: "Radio en px del hueco alrededor del cursor; 0 lo desactiva." },
        { name: "scatter", type: "number", default: "1.5", description: "Dispersión en px: da grosor a las curvas." },
        { name: "drift", type: "number", default: "1", description: "Amplitud en px del movimiento en reposo." },
        { name: "padding", type: "number", default: "24", description: "Margen interior en px." },
      ],
    },
    {
      name: "textShape",
      description: "`textShape(text, options)`: texto, fórmulas o emoji, con saltos de línea.",
      props: [
        { name: "fontFamily", type: "string", default: '"Geist Variable", sans-serif' },
        { name: "fontWeight", type: "number | string", default: "700" },
      ],
    },
    {
      name: "curveShape",
      description: "`curveShape(fn, options)`: curva paramétrica `t → [x, y]`; `null` corta el trazo.",
      props: [
        { name: "from", type: "number", default: "0" },
        { name: "to", type: "number", default: "2π" },
        { name: "steps", type: "number", default: "2000", description: "Tramos en que se divide la curva." },
      ],
    },
    {
      name: "implicitShape",
      description: "`implicitShape(fn, options)`: puntos donde `fn(x, y)` vale 0.",
      props: [
        { name: "x", type: "[number, number]", default: "[-3, 3]" },
        { name: "y", type: "[number, number]", default: "[-3, 3]" },
        { name: "resolution", type: "number", default: "240", description: "Celdas por lado de la malla." },
      ],
    },
    {
      name: "pathShape",
      description: "`pathShape(d, options)`: uno o varios paths SVG.",
      props: [
        { name: "viewBox", type: "string", default: '"0 0 24 24"' },
        { name: "stroke", type: "number", description: "Grosor del trazo; sin él se rellena." },
      ],
    },
    { name: "drawShape", description: "`drawShape(draw, width, height)`: dibuja con `CanvasRenderingContext2D` en un lienzo de 400 × 400 por defecto." },
    { name: "imageShape", description: "`imageShape(src)`: silueta de una imagen con transparencia." },
    { name: "pointsShape", description: "`pointsShape(points)`: lista propia de puntos `[x, y]`." },
  ],
})
