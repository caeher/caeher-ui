import { Button, NoiseOverlay, WaveBackground } from "@caeher/ui"

export default function WaveBackgroundBasic() {
  return (
    <section className="dark fx-surface grid h-[480px] w-full max-w-sm place-content-center justify-items-center gap-3 rounded-2xl bg-background px-8 text-center text-foreground">
      <WaveBackground colors="aurora" />
      <NoiseOverlay layer="under" opacity={0.2} />
      <h3 className="text-3xl font-semibold tracking-tight">Tu año con Caeher</h3>
      <p className="text-sm text-muted-foreground">Proyectos, horas sociales y logros de 2026.</p>
      <Button className="mt-2">Ver resumen</Button>
    </section>
  )
}
