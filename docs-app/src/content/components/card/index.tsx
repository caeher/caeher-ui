import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/card.tsx"],
  links: [SHADCN("card")],
  imports: ["Card", "CardHeader", "CardTitle", "CardDescription", "CardAction", "CardContent", "CardFooter"],
  anatomy: `
<Card>
  <CardHeader>
    <CardTitle />
    <CardDescription />
    <CardAction />
  </CardHeader>
  <CardContent />
  <CardFooter />
</Card>`,
  examples: [
    { id: "basic", title: "Tarjeta completa", description: "`CardAction` se coloca arriba a la derecha de la cabecera." },
    { id: "form", title: "Con formulario" },
  ],
  api: [
    { name: "Card", extends: 'React.ComponentProps<"div">' },
    { name: "CardHeader", extends: 'React.ComponentProps<"div">', description: "Rejilla de título, descripción y acción." },
    { name: "CardTitle / CardDescription", extends: 'React.ComponentProps<"div">' },
    { name: "CardAction", extends: 'React.ComponentProps<"div">', description: "Acción alineada a la derecha de la cabecera." },
    { name: "CardContent / CardFooter", extends: 'React.ComponentProps<"div">' },
  ],
})
