import { Tabs, TabsContent, TabsList, TabsTrigger } from "@caeher/ui"

export default function TabsLine() {
  return (
    <Tabs defaultValue="preview" className="w-full max-w-sm">
      <TabsList variant="line">
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Código</TabsTrigger>
        <TabsTrigger value="api">API</TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="text-sm text-muted-foreground">
        Vista previa del componente.
      </TabsContent>
      <TabsContent value="code" className="text-sm text-muted-foreground">
        Código fuente del ejemplo.
      </TabsContent>
      <TabsContent value="api" className="text-sm text-muted-foreground">
        Tabla de props.
      </TabsContent>
    </Tabs>
  )
}
