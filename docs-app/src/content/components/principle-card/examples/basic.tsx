import { Gauge, Layers, Sparkles } from "lucide-react"
import { PrincipleCard } from "@caeher/ui"

export default function PrincipleCardBasic() {
  return (
    <div className="grid w-full gap-8 sm:grid-cols-3">
      <PrincipleCard num="01" icon={<Sparkles />} title="Simple primero">
        La solución más simple que cumple los requisitos.
      </PrincipleCard>
      <PrincipleCard num="02" icon={<Gauge />} title="Rápido por defecto">
        Rendimiento medido, no supuesto.
      </PrincipleCard>
      <PrincipleCard num="03" icon={<Layers />} title="Componible">
        Piezas pequeñas que encajan entre sí.
      </PrincipleCard>
    </div>
  )
}
