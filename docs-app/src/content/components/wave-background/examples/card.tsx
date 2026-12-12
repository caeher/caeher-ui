import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, NoiseOverlay, WaveBackground } from "@caeher/ui"

export default function WaveBackgroundCard() {
  return (
    <Card className="fx-surface w-full max-w-sm pt-28">
      <WaveBackground edges="top" intensity={0.7} />
      <NoiseOverlay layer="under" />
      <CardHeader>
        <CardTitle>Feria de proyección social</CardTitle>
        <CardDescription>Facultad de Ingeniería y Arquitectura</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">Conoce las oportunidades de servicio social del próximo ciclo.</CardContent>
      <CardFooter>
        <Button className="fx-noise">Inscribirme</Button>
      </CardFooter>
    </Card>
  )
}
