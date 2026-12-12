import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/stat-card.tsx"],
  imports: ["StatCard", "StatGrid"],
  anatomy: `
<StatGrid>
  <StatCard label="Solicitudes" value="128" sub="+12 esta semana" />
</StatGrid>`,
  examples: [
    { id: "grid", title: "Panel de métricas", description: "`StatGrid` reparte las tarjetas en 2 columnas y 4 en pantallas grandes.", align: "start" },
    { id: "trend", title: "Con tendencia", description: "`trend` muestra la variación con ícono y color; `positive: false` invierte el color cuando subir es malo.", align: "start" },
  ],
  api: [
    {
      name: "StatCard",
      extends: 'React.ComponentProps<"div">',
      props: [
        { name: "label", type: "React.ReactNode", required: true },
        { name: "value", type: "React.ReactNode", required: true, description: "Se muestra en Geist Mono con cifras tabulares." },
        { name: "sub", type: "React.ReactNode" },
        { name: "icon", type: "React.ReactNode" },
        {
          name: "trend",
          type: "{ value: React.ReactNode; direction: \"up\" | \"down\" | \"flat\"; positive?: boolean; label?: string }",
          description: "Variación respecto al periodo anterior. Incluye texto accesible («Sube», «Baja»).",
        },
      ],
    },
    { name: "StatGrid", extends: 'React.ComponentProps<"div">', description: "Rejilla responsive para `StatCard`." },
  ],
})
