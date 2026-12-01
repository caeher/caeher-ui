import { Reveal } from "@caeher/ui"

export default function RevealOnView() {
  return (
    <div className="h-56 w-full max-w-sm overflow-y-auto rounded-md border border-border-card p-4">
      <p className="h-64 text-sm text-muted-foreground">Desplázate hacia abajo ↓</p>
      <Reveal onView>
        <div className="rounded-md bg-muted p-6 text-center text-sm text-foreground">¡Hola! Aparezco al entrar en pantalla.</div>
      </Reveal>
    </div>
  )
}
