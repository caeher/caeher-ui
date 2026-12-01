import { Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@caeher/ui"

export default function CardBasic() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>React Tiptap Editor</CardTitle>
        <CardDescription>Editor de texto enriquecido para React.</CardDescription>
        <CardAction>
          <Badge variant="gold">Open source</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Extensiones, barra de herramientas configurable y salida en HTML o JSON.
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Ver proyecto</Button>
        <Button size="sm" variant="ghost">
          Código
        </Button>
      </CardFooter>
    </Card>
  )
}
