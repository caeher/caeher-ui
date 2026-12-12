import { DescriptionList } from "@caeher/ui"

export default function DescriptionListBasic() {
  return (
    <DescriptionList
      className="w-full max-w-xl"
      items={[
        { term: "Estudiante", description: "María Rodríguez" },
        { term: "Carné", description: <span className="font-mono">MR21034</span> },
        { term: "Carrera", description: "Ingeniería de Sistemas Informáticos" },
        { term: "Organización", description: "Asociación Comunal San Jacinto" },
        { term: "Horas requeridas", description: <span className="tabular">500</span> },
        { term: "Asesor", description: "Ing. Carlos Martínez" },
      ]}
    />
  )
}
