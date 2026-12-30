import * as React from "react"
import { CircleCheckIcon, ClockIcon, MailIcon, MapPinIcon, SendIcon } from "lucide-react"
import { Button, EmailField, FeatureGrid, MarketingHeading, MarketingSection, SelectField, TextField, TextareaField } from "@caeher/ui"

const topics = [
  { value: "ventas", label: "Quiero conocer los planes" },
  { value: "soporte", label: "Necesito ayuda con mi cuenta" },
  { value: "otro", label: "Otro tema" },
]

export default function ContactBlock() {
  const [sent, setSent] = React.useState(false)
  return (
    <MarketingSection className="rounded-xl border border-border-card">
      <div className="grid gap-12 @4xl:grid-cols-2">
        <div className="grid content-start gap-10">
          <MarketingHeading eyebrow="Contacto" title="Cuéntanos qué estás construyendo" description="Te responde una persona del equipo, no un formulario automático." />
          <FeatureGrid
            columns={2}
            variant="inline"
            className="gap-y-6 @4xl:grid-cols-1"
            items={[
              { icon: <MailIcon />, title: "Correo", description: "hola@example.com" },
              { icon: <ClockIcon />, title: "Horario", description: "Lunes a viernes, de 8:00 a 17:00" },
              { icon: <MapPinIcon />, title: "Oficina", description: "San Salvador, El Salvador" },
            ]}
          />
        </div>
        {sent ? (
          <div role="status" className="grid min-h-96 place-content-center justify-items-center gap-3 rounded-lg border border-border-card bg-card p-6 text-center">
            <CircleCheckIcon aria-hidden className="size-8 text-success" />
            <h3 className="text-xl tracking-[-0.4px]">Mensaje enviado</h3>
            <p className="text-sm text-text-soft">Te responderemos en un día laborable.</p>
            <Button variant="ghost" size="sm" onClick={() => setSent(false)}>Enviar otro</Button>
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
            className="grid gap-4 rounded-lg border border-border-card bg-card p-5 @2xl:p-6"
          >
            <div className="grid gap-4 @2xl:grid-cols-2">
              <TextField name="name" label="Nombre" autoComplete="name" required />
              <EmailField name="email" label="Correo electrónico" required />
            </div>
            <SelectField name="topic" label="Tema" options={topics} defaultValue="ventas" className="w-full" />
            <TextareaField name="message" label="Mensaje" rows={5} maxLength={600} showCount required />
            <Button type="submit" className="justify-self-start">Enviar mensaje <SendIcon /></Button>
          </form>
        )}
      </div>
    </MarketingSection>
  )
}
