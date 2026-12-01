import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@caeher/ui"

export default function AccordionMultiple() {
  return (
    <Accordion type="multiple" defaultValue={["envio", "devoluciones"]} className="w-full max-w-md">
      <AccordionItem value="envio">
        <AccordionTrigger>Envío</AccordionTrigger>
        <AccordionContent>Entregas en 24–48 h en días laborables.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="devoluciones">
        <AccordionTrigger>Devoluciones</AccordionTrigger>
        <AccordionContent>Tienes 30 días para devolver cualquier pedido.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="garantia" disabled>
        <AccordionTrigger>Garantía (no disponible)</AccordionTrigger>
        <AccordionContent>—</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
