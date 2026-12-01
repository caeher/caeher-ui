import { Card, CardContent, CardDescription, CardHeader, CardTitle, Tabs, TabsContent, TabsList, TabsTrigger } from "@caeher/ui"

export default function TabsBasic() {
  return (
    <Tabs defaultValue="cuenta" className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="cuenta">Cuenta</TabsTrigger>
        <TabsTrigger value="seguridad">Seguridad</TabsTrigger>
        <TabsTrigger value="avanzado" disabled>
          Avanzado
        </TabsTrigger>
      </TabsList>
      <TabsContent value="cuenta">
        <Card>
          <CardHeader>
            <CardTitle>Cuenta</CardTitle>
            <CardDescription>Nombre, usuario y foto.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">Cristian · @caeher</CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="seguridad">
        <Card>
          <CardHeader>
            <CardTitle>Seguridad</CardTitle>
            <CardDescription>Contraseña y verificación en dos pasos.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">2FA activado</CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
