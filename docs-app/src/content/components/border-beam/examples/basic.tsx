import { BorderBeam, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, EmailField, PasswordField } from "@caeher/ui"

export default function BorderBeamBasic() {
  return (
    <Card className="relative w-full max-w-sm">
      <CardHeader>
        <CardTitle>Iniciar sesión</CardTitle>
        <CardDescription>Usa tu correo institucional.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <EmailField label="Correo" placeholder="tu@correo.com" />
        <PasswordField label="Contraseña" />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Entrar</Button>
      </CardFooter>
      <BorderBeam />
    </Card>
  )
}
