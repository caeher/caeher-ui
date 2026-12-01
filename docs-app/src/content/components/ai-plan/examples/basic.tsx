import { AiPlan } from "@caeher/ui"

export default function AiPlanBasic() {
  return (
    <AiPlan
      title="Migrar la documentación"
      className="w-full max-w-md"
      steps={[
        { title: "Leer la issue", status: "done" },
        { title: "Definir el formato de contenido", description: "TSX por carpeta", status: "done" },
        { title: "Crear la plantilla de página", status: "current" },
        { title: "Migrar los componentes", status: "pending" },
      ]}
    />
  )
}
