import type { CSSProperties } from "react"
import { Alert, AlertDescription, AlertTitle, Badge, Button } from "@caeher/ui"

export default function NoiseOverlayClassName() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button className="fx-noise">Inscribirme</Button>
        <Button variant="outline" className="fx-noise fx-noise-animated">Ver más</Button>
        <Badge variant="solid" className="fx-noise">Nuevo</Badge>
      </div>
      <Alert variant="info" className="fx-noise" style={{ "--noise-opacity": 0.1, "--noise-size": "140px" } as CSSProperties}>
        <AlertTitle>Convocatoria abierta</AlertTitle>
        <AlertDescription>Recepción de proyectos hasta el 15 de enero.</AlertDescription>
      </Alert>
    </div>
  )
}
