import * as React from "react"
import { CircleCheckIcon, MailIcon } from "lucide-react"
import { Button, InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@caeher/ui"

const LENGTH = 6

export default function VerifyCodeBlock() {
  const [code, setCode] = React.useState("")
  const [verified, setVerified] = React.useState(false)
  const [resent, setResent] = React.useState(false)

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    // Comprueba el código en tu servidor antes de darlo por válido.
    if (code.length === LENGTH) setVerified(true)
  }

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid min-h-[460px] place-items-center px-4 py-10">
        {verified ? (
          <div role="status" className="grid max-w-sm justify-items-center gap-3 text-center">
            <span className="grid size-12 place-items-center rounded-full bg-success-subtle text-success"><CircleCheckIcon aria-hidden className="size-6" /></span>
            <h2 className="text-2xl font-normal tracking-[-0.04em]">Correo verificado</h2>
            <p className="text-sm text-text-soft">Tu cuenta está lista. Ya puedes entrar a tu espacio.</p>
            <Button className="mt-3" onClick={() => { setVerified(false); setCode("") }}>Continuar</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid w-full max-w-sm justify-items-center gap-6 text-center">
            <span className="grid size-12 place-items-center rounded-full border border-brand-muted bg-brand-subtle text-brand-foreground"><MailIcon aria-hidden className="size-5" /></span>
            <div className="grid gap-1.5">
              <h2 className="text-2xl font-normal tracking-[-0.04em]">Revisa tu correo</h2>
              <p className="text-sm text-text-soft">Escribe el código de {LENGTH} dígitos que enviamos a <strong className="font-medium text-foreground">lucia@example.com</strong>.</p>
            </div>
            <InputOTP maxLength={LENGTH} value={code} onChange={setCode} inputMode="numeric" pattern="^[0-9]+$" autoComplete="one-time-code" aria-label="Código de verificación">
              <InputOTPGroup>{[0, 1, 2].map((index) => <InputOTPSlot key={index} index={index} className="h-11 w-10 font-mono text-lg" />)}</InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>{[3, 4, 5].map((index) => <InputOTPSlot key={index} index={index} className="h-11 w-10 font-mono text-lg" />)}</InputOTPGroup>
            </InputOTP>
            <Button type="submit" className="w-full max-w-[280px]" disabled={code.length < LENGTH}>Verificar</Button>
            <p role="status" className="text-[13px] text-text-soft">
              {resent ? (
                "Te enviamos un código nuevo."
              ) : (
                <>¿No te llegó? <button type="button" onClick={() => setResent(true)} className="cursor-pointer text-foreground underline underline-offset-4">Reenviar código</button></>
              )}
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
