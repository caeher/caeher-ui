import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/stepper.tsx"],
  imports: ["Stepper"],
  anatomy: `
<Stepper
  steps={[
    { label: "Solicitud", status: "complete" },
    { label: "Revisión", description: "Coordinación", status: "current", aside: <StatusBadge /> },
    { label: "Constancia", status: "upcoming" },
  ]}
/>`,
  examples: [
    { id: "basic", title: "Etapas del servicio social", description: "Cada paso es `complete`, `current` o `upcoming`; el actual recibe `aria-current=\"step\"`.", align: "start" },
  ],
  api: [
    {
      name: "Stepper",
      extends: 'React.ComponentProps<"ol">',
      props: [
        { name: "steps", type: "Step[]", required: true, description: "`{ label, description?, status, aside? }`; `aside` va alineado a la derecha (fecha, estado…)." },
      ],
    },
  ],
})
