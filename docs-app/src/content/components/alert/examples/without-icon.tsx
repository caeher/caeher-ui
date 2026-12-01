import { Alert, AlertDescription, AlertTitle } from "@caeher/ui"

export default function AlertWithoutIcon() {
  return (
    <Alert className="max-w-lg">
      <AlertTitle>Sin icono</AlertTitle>
      <AlertDescription>El título y la descripción ocupan todo el ancho.</AlertDescription>
    </Alert>
  )
}
