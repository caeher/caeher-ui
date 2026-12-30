import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon, PartyPopperIcon } from "lucide-react"
import { Button, DescriptionList, RadioGroupField, Stepper, TextField, TextareaField, type Step } from "@caeher/ui"

const steps = [
  { label: "Tu espacio", description: "Nombre y dirección" },
  { label: "Tu equipo", description: "Tamaño e invitaciones" },
  { label: "Revisión", description: "Confirma los datos" },
]

const sizes = [
  { value: "Solo yo", label: "Solo yo" },
  { value: "De 2 a 10", label: "De 2 a 10 personas" },
  { value: "Más de 10", label: "Más de 10 personas" },
]

export default function OnboardingBlock() {
  const [step, setStep] = React.useState(0)
  const [data, setData] = React.useState({ name: "", slug: "", size: "De 2 a 10", invites: "" })
  const done = step === steps.length
  const set = (patch: Partial<typeof data>) => setData((current) => ({ ...current, ...patch }))

  const progress: Step[] = steps.map((item, index) => ({ ...item, status: index < step ? "complete" : index === step ? "current" : "upcoming" }))

  return (
    <div className="@container overflow-hidden rounded-xl border border-border-card bg-background">
      <div className="grid @3xl:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="border-b border-border-card bg-card p-5 @3xl:border-r @3xl:border-b-0 @3xl:p-6">
          <p className="text-eyebrow mb-3">Configura tu cuenta</p>
          <Stepper steps={progress} />
        </aside>
        {done ? (
          <div role="status" className="grid min-h-[400px] place-content-center justify-items-center gap-3 p-6 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-success-subtle text-success"><PartyPopperIcon aria-hidden className="size-5" /></span>
            <h2 className="text-2xl font-normal tracking-[-0.04em]">{data.name} está listo</h2>
            <p className="text-sm text-text-soft">Ya puedes crear tu primer proyecto.</p>
            <Button variant="outline" className="mt-2" onClick={() => setStep(0)}>Volver a empezar</Button>
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              setStep(step + 1)
            }}
            className="flex min-h-[400px] flex-col gap-6 p-5 @3xl:p-8"
          >
            <div className="grid gap-1">
              <p className="font-mono text-[11px] text-text-dim">Paso {step + 1} de {steps.length}</p>
              <h2 className="text-2xl font-normal tracking-[-0.04em]">{steps[step].label}</h2>
            </div>
            <div className="grid max-w-lg gap-5">
              {step === 0 && (
                <>
                  <TextField label="Nombre del espacio" value={data.name} onChange={(event) => set({ name: event.target.value })} placeholder="Estudio Norte" required />
                  <TextField label="Dirección" startAddon="caeher.dev/" value={data.slug} onChange={(event) => set({ slug: event.target.value })} placeholder="estudio-norte" pattern="[a-z0-9\-]+" title="Solo minúsculas, números y guiones" hint="Minúsculas, números y guiones." required />
                </>
              )}
              {step === 1 && (
                <>
                  <RadioGroupField label="¿Cuántas personas lo usarán?" options={sizes} value={data.size} onValueChange={(size) => set({ size })} />
                  <TextareaField label="Invitar por correo" rows={3} value={data.invites} onChange={(event) => set({ invites: event.target.value })} placeholder="ana@example.com, diego@example.com" hint="Opcional. Separa los correos con comas." />
                </>
              )}
              {step === 2 && (
                <DescriptionList
                  columns={1}
                  items={[
                    { term: "Espacio", description: data.name },
                    { term: "Dirección", description: `caeher.dev/${data.slug}` },
                    { term: "Equipo", description: data.size },
                    { term: "Invitaciones", description: data.invites || "Ninguna por ahora" },
                  ]}
                />
              )}
            </div>
            <div className="mt-auto flex justify-between gap-3 border-t border-border-card pt-5">
              <Button type="button" variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeftIcon /> Atrás</Button>
              <Button type="submit">{step === steps.length - 1 ? "Crear espacio" : "Continuar"} <ArrowRightIcon /></Button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
