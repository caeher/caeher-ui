import { CircleAlert, CircleCheck, Info, Sparkles, TriangleAlert } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@caeher/ui"

export default function AlertVariants() {
  return (
    <div className="grid w-full max-w-lg gap-3">
      <Alert>
        <Sparkles />
        <AlertTitle>Novedad</AlertTitle>
        <AlertDescription>Ya puedes exportar tus proyectos.</AlertDescription>
      </Alert>
      <Alert variant="info">
        <Info />
        <AlertTitle>Mantenimiento programado</AlertTitle>
        <AlertDescription>El domingo de 02:00 a 03:00.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CircleCheck />
        <AlertTitle>Guardado</AlertTitle>
        <AlertDescription>Los cambios se aplicaron.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <TriangleAlert />
        <AlertTitle>Cuota casi agotada</AlertTitle>
        <AlertDescription>Has usado el 90 % de tu plan.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlert />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>No se pudo enviar el formulario.</AlertDescription>
      </Alert>
    </div>
  )
}
