import * as React from "react"
import { ArrowLeftIcon, KeyRoundIcon, MailCheckIcon } from "lucide-react"
import { Button, EmailField } from "@caeher/ui"

export default function RecoverPasswordBlock() {
  const [sentTo, setSentTo] = React.useState<string>()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSentTo(String(new FormData(event.currentTarget).get("email")))
  }

  const Icon = sentTo ? MailCheckIcon : KeyRoundIcon
  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid min-h-[460px] place-items-center px-4 py-10">
        <div className="grid w-full max-w-sm gap-6">
          <span className="grid size-11 place-items-center rounded-md border border-brand-muted bg-brand-subtle text-brand-foreground"><Icon aria-hidden className="size-5" /></span>
          {sentTo ? (
            <div role="status" className="grid gap-1.5">
              <h2 className="text-2xl font-normal tracking-[-0.04em]">Revisa tu bandeja</h2>
              {/* El mismo texto exista o no la cuenta: no revela quién está registrado. */}
              <p className="text-sm leading-relaxed text-text-soft">Si <strong className="font-medium text-foreground">{sentTo}</strong> tiene una cuenta, recibirá un enlace que caduca en 30 minutos.</p>
            </div>
          ) : (
            <div className="grid gap-1.5">
              <h2 className="text-2xl font-normal tracking-[-0.04em]">Recupera tu acceso</h2>
              <p className="text-sm leading-relaxed text-text-soft">Te enviaremos un enlace para elegir una contraseña nueva.</p>
            </div>
          )}
          {sentTo ? (
            <Button variant="outline" onClick={() => setSentTo(undefined)}>Usar otro correo</Button>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4">
              <EmailField name="email" label="Correo electrónico" placeholder="nombre@empresa.com" required />
              <Button type="submit">Enviar enlace</Button>
            </form>
          )}
          <a href="#iniciar-sesion" className="inline-flex items-center gap-1.5 justify-self-start text-[13px] text-text-soft no-underline hover:text-foreground"><ArrowLeftIcon aria-hidden className="size-3.5" /> Volver a iniciar sesión</a>
        </div>
      </div>
    </div>
  )
}
