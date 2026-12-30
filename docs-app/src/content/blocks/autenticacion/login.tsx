import * as React from "react"
import { ArrowRightIcon, Building2Icon } from "lucide-react"
import { Button, CheckboxField, EmailField, LabeledDivider, Logo, PasswordField } from "@caeher/ui"

export default function LoginBlock() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    // Envía aquí `new FormData(event.currentTarget)` a tu API.
  }

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid min-h-[560px] place-items-center px-4 py-10">
        <div className="grid w-full max-w-sm gap-6">
          <header className="grid justify-items-center gap-3 text-center">
            <Logo size={40} />
            <div className="grid gap-1">
              <h2 className="text-2xl font-normal tracking-[-0.04em]">Te damos la bienvenida</h2>
              <p className="text-sm text-text-soft">Inicia sesión en tu espacio de trabajo.</p>
            </div>
          </header>
          <div className="grid gap-5 rounded-lg border border-border-card bg-card p-5 @md:p-6">
            <form onSubmit={handleSubmit} className="grid gap-4">
              <EmailField name="email" label="Correo electrónico" placeholder="nombre@empresa.com" required />
              <PasswordField name="password" label="Contraseña" required />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CheckboxField name="remember" label="Recordarme" />
                <a href="#recuperar" className="text-[13px] text-brand-foreground underline-offset-4 hover:underline">¿Olvidaste tu contraseña?</a>
              </div>
              <Button type="submit" className="w-full">Iniciar sesión <ArrowRightIcon /></Button>
            </form>
            <LabeledDivider>o</LabeledDivider>
            <Button variant="outline" className="w-full"><Building2Icon /> Acceso empresarial (SSO)</Button>
          </div>
          <p className="text-center text-[13px] text-text-soft">
            ¿Aún no tienes cuenta? <a href="#crear-cuenta" className="text-foreground underline underline-offset-4">Crear cuenta</a>
          </p>
        </div>
      </div>
    </div>
  )
}
