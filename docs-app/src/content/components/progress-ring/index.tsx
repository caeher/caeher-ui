import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/progress-ring.tsx"],
  imports: ["ProgressRing"],
  anatomy: `<ProgressRing value={312} max={500} label="horas" />`,
  examples: [
    { id: "basic", title: "Horas de servicio social", description: "El porcentaje se calcula con `value / max` y se muestra en Geist Mono. `children` reemplaza el contenido central." },
  ],
  api: [
    {
      name: "ProgressRing",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "value", type: "number", required: true },
        { name: "max", type: "number", default: "100" },
        { name: "size", type: "number", default: "180", description: "Diámetro en px." },
        { name: "thickness", type: "number", default: "12", description: "Grosor del anillo en px." },
        { name: "label", type: "React.ReactNode", description: "Texto bajo el porcentaje." },
      ],
    },
  ],
  notes: ["Expone `role=\"progressbar\"` con `aria-valuenow`, `aria-valuemin` y `aria-valuemax`."],
})
