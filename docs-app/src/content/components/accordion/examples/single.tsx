import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@caeher/ui"

export default function AccordionSingle() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1" className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>¿Qué es Caeher UI?</AccordionTrigger>
        <AccordionContent>El design system del portafolio de Caeher, publicado como paquete de React.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>¿Sobre qué está construido?</AccordionTrigger>
        <AccordionContent>shadcn/ui, Radix UI, React 19 y Tailwind CSS v4.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>¿Necesito Tailwind?</AccordionTrigger>
        <AccordionContent>No: basta con importar los estilos compilados del paquete.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
