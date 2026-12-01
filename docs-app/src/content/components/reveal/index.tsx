import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/motion.tsx"],
  imports: ["Reveal"],
  anatomy: `<Reveal variant="up" delay={0} onView>Contenido</Reveal>`,
  examples: [
    { id: "basic", title: "Variantes", description: "Pulsa «Repetir» para volver a montar los elementos." },
    { id: "on-view", title: "Al entrar en pantalla", description: "Con `onView` espera a que el elemento sea visible (IntersectionObserver)." },
  ],
  notes: ["Con `prefers-reduced-motion` las animaciones se reducen a un cambio instantáneo."],
  api: [
    {
      name: "Reveal",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "variant", type: '"up" | "fade" | "scale" | "left" | "right"', default: '"up"' },
        { name: "delay", type: "number", default: "0", description: "Retraso en ms." },
        { name: "onView", type: "boolean", default: "false", description: "Espera a que entre en pantalla; por defecto anima al montar." },
      ],
    },
  ],
})
