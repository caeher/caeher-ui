import { Tabs, TabsContent, TabsList, TabsTrigger } from "@caeher/ui"

export default function TabsVertical() {
  return (
    <Tabs defaultValue="general" orientation="vertical" className="w-full max-w-md flex-row">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="equipo">Equipo</TabsTrigger>
        <TabsTrigger value="facturacion">Facturación</TabsTrigger>
      </TabsList>
      <TabsContent value="general" className="p-2 text-sm text-muted-foreground">
        Ajustes generales del espacio de trabajo.
      </TabsContent>
      <TabsContent value="equipo" className="p-2 text-sm text-muted-foreground">
        Miembros e invitaciones.
      </TabsContent>
      <TabsContent value="facturacion" className="p-2 text-sm text-muted-foreground">
        Plan, facturas y método de pago.
      </TabsContent>
    </Tabs>
  )
}
