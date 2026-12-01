import { ArrowRightIcon, LockKeyholeIcon } from "lucide-react"
import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Input, Label, Separator } from "@caeher/ui"

export default function LoginBlock() {
  return (
    <main className="grid min-h-[520px] place-items-center rounded-xl bg-muted/20 p-4 sm:p-8">
      <Card className="w-full max-w-md gap-5">
        <CardHeader className="gap-3 text-center">
          <div className="mx-auto grid size-11 place-items-center rounded-xl bg-tag text-tag-foreground"><LockKeyholeIcon className="size-5" /></div>
          <div className="grid gap-1.5">
            <CardTitle className="text-xl">Te damos la bienvenida</CardTitle>
            <CardDescription>Inicia sesión en tu espacio de trabajo.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="login-email">Correo electrónico</Label>
            <Input id="login-email" type="email" placeholder="nombre@empresa.com" />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center justify-between"><Label htmlFor="login-password">Contraseña</Label><a href="#recuperar" className="text-xs text-muted-foreground underline-offset-4 hover:underline">¿La olvidaste?</a></div>
            <Input id="login-password" type="password" placeholder="••••••••" />
          </div>
          <Button className="w-full">Iniciar sesión <ArrowRightIcon /></Button>
          <div className="flex items-center gap-3 text-xs text-text-dim"><Separator className="flex-1" />o continúa con<Separator className="flex-1" /></div>
          <Button variant="outline" className="w-full"><LockKeyholeIcon /> Continuar con acceso empresarial</Button>
        </CardContent>
        <CardFooter className="justify-center border-t text-xs text-muted-foreground">¿Aún no tienes cuenta? <a href="#crear-cuenta" className="ml-1 text-foreground underline-offset-4 hover:underline">Crear cuenta</a></CardFooter>
      </Card>
    </main>
  )
}
