import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/motion.tsx", "src/hooks/use-presence.ts"],
  imports: ["Presence", "usePresence"],
  anatomy: `<Presence show={open} variant="fade" duration={200}>Contenido</Presence>`,
  examples: [{ id: "basic", title: "Entrar y salir", description: "El elemento sigue montado hasta que termina la animación de salida." }],
  api: [
    {
      name: "Presence",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "show", type: "boolean", required: true },
        { name: "variant", type: '"fade" | "scale" | "slide-up" | "slide-left" | "slide-right"', default: '"fade"' },
        { name: "duration", type: "number", default: "200", description: "Duración en ms." },
        { name: "as", type: "React.ElementType", default: '"div"' },
      ],
    },
    { name: "usePresence", description: "`usePresence(show, duration)` devuelve `true` mientras el elemento debe seguir montado." },
  ],
})
