import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/motion.tsx"],
  imports: ["Stagger"],
  anatomy: `
<Stagger as="ul" variant="up" step={70} delay={0}>
  <li />
  <li />
</Stagger>`,
  examples: [{ id: "basic", title: "Lista escalonada", description: "Cada hijo recibe un `Reveal` con `delay + i * step`." }],
  api: [
    {
      name: "Stagger",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "variant", type: '"up" | "fade" | "scale" | "left" | "right"', default: '"up"' },
        { name: "step", type: "number", default: "70", description: "Retraso entre hijos en ms." },
        { name: "delay", type: "number", default: "0", description: "Retraso inicial en ms." },
        { name: "as", type: "React.ElementType", default: '"div"' },
      ],
    },
  ],
})
