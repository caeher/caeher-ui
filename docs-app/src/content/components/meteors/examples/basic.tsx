import { Button, Meteors } from "@caeher/ui"

export default function MeteorsBasic() {
  return (
    <div className="fx-surface grid min-h-80 w-full place-content-center justify-items-center gap-4 overflow-hidden rounded-xl border border-border-card bg-card p-8 text-center">
      <Meteors count={30} />
      <p className="text-3xl font-semibold tracking-tight">Noche de astronomía</p>
      <p className="max-w-sm text-sm text-muted-foreground">Observación de las gemínidas desde la Ciudad Universitaria.</p>
      <Button>Reservar lugar</Button>
    </div>
  )
}
