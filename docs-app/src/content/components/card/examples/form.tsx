import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, TextField } from "@caeher/ui"

export default function CardForm() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Iniciar sesión</CardTitle>
        <CardDescription>Usa tu correo y contraseña.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <TextField label="Correo" type="email" placeholder="tu@correo.com" />
        <TextField label="Contraseña" type="password" />
      </CardContent>
      <CardFooter>
        <Button className="w-full">Entrar</Button>
      </CardFooter>
    </Card>
  )
}
