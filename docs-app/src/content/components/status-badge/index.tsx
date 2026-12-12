import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/status-badge.tsx"],
  imports: ["StatusBadge", "STATUS_CATALOG"],
  anatomy: `<StatusBadge status="en_revision" />`,
  examples: [
    { id: "catalog", title: "Estados de trámite", description: "El catálogo `STATUS_CATALOG` cubre los estados comunes de trámites y aprobaciones, con tono e icono." },
    { id: "custom", title: "Estados propios", description: "Pasa `label` y `tone` directamente, o un catálogo propio en `statuses`." },
  ],
  api: [
    {
      name: "StatusBadge",
      extends: "Badge (salvo variant)",
      props: [
        { name: "status", type: "StatusKey | string", description: "Clave del catálogo: borrador, pendiente, en_revision, aprobado, activo, observado, rechazado, cerrado, finalizado." },
        { name: "label", type: "React.ReactNode", description: "Sustituye el texto del catálogo." },
        { name: "tone", type: '"default" | "success" | "warning" | "info" | "brand"' },
        { name: "statuses", type: "Record<string, StatusDef>", default: "STATUS_CATALOG" },
        { name: "showIcon", type: "boolean", default: "true" },
        { name: "size", type: '"default" | "sm"', default: '"default"' },
      ],
    },
  ],
})
