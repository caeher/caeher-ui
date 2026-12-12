import { Card, CardContent, CardDescription, CardHeader, CardTitle, NoiseOverlay } from "@caeher/ui"

export default function NoiseOverlayBasic() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      {(["under", "over"] as const).map((layer) => (
        <Card key={layer} className="fx-surface">
          <NoiseOverlay layer={layer} opacity={0.18} />
          <CardHeader>
            <CardTitle>layer="{layer}"</CardTitle>
            <CardDescription>Servicio social · Ciclo I</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">320 de 500 horas completadas.</CardContent>
        </Card>
      ))}
    </div>
  )
}
