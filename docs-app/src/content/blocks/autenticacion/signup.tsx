import * as React from "react"
import { CheckIcon, CircleIcon } from "lucide-react"
import { Button, CheckboxField, EmailField, PasswordField, TestimonialHighlight, TextField, Wordmark, cn } from "@caeher/ui"

const rules = [
  { label: "8 caracteres o más", test: (value: string) => value.length >= 8 },
  { label: "Una mayúscula", test: (value: string) => /\p{Lu}/u.test(value) },
  { label: "Un número", test: (value: string) => /\d/.test(value) },
]

export default function SignupBlock() {
  const [password, setPassword] = React.useState("")
  const [error, setError] = React.useState<string>()

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!rules.every((rule) => rule.test(password))) return setError("La contraseña no cumple todos los requisitos.")
    setError(undefined)
    // Crea la cuenta con `new FormData(event.currentTarget)`.
  }

  return (
    <div className="@container overflow-hidden rounded-xl border border-border-card bg-background">
      <div className="grid min-h-[620px] @4xl:grid-cols-2">
        <div className="grid content-center gap-8 px-5 py-10 @2xl:px-12">
          <Wordmark name="Caeher Studio" logo href="#inicio" className="justify-self-start" />
          <div className="grid gap-1.5">
            <h2 className="text-3xl font-normal tracking-[-0.05em]">Crea tu espacio</h2>
            <p className="text-sm text-text-soft">14 días de prueba, sin tarjeta de crédito.</p>
          </div>
          <form onSubmit={handleSubmit} className="grid max-w-md gap-4">
            <div className="grid gap-4 @md:grid-cols-2">
              <TextField name="name" label="Nombre" autoComplete="given-name" required />
              <TextField name="lastName" label="Apellido" autoComplete="family-name" required />
            </div>
            <EmailField name="email" label="Correo de trabajo" placeholder="nombre@empresa.com" required />
            <div className="grid gap-2.5">
              <PasswordField
                name="password"
                label="Contraseña"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={error}
                required
              />
              <ul aria-label="Requisitos de la contraseña" className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                {rules.map((rule) => {
                  const met = rule.test(password)
                  const Icon = met ? CheckIcon : CircleIcon
                  return (
                    <li key={rule.label} className={cn("flex items-center gap-1.5", met ? "text-success" : "text-text-dim")}>
                      <Icon aria-hidden className="size-3" />
                      {rule.label}
                      <span className="sr-only">{met ? "(cumplido)" : "(pendiente)"}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <CheckboxField name="terms" label="Acepto los términos y la política de privacidad" required />
            <Button type="submit" size="lg" className="w-full">Crear cuenta</Button>
          </form>
          <p className="text-[13px] text-text-soft">
            ¿Ya tienes cuenta? <a href="#iniciar-sesion" className="text-foreground underline underline-offset-4">Inicia sesión</a>
          </p>
        </div>
        <div className="hidden place-items-center border-l border-border-card bg-card p-12 @4xl:grid">
          <TestimonialHighlight
            name="Lucía Paredes"
            role="Directora de diseño"
            quote="En una tarde teníamos al equipo dentro y el primer proyecto en marcha."
          />
        </div>
      </div>
    </div>
  )
}
