import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/dialog.tsx"],
  links: [SHADCN("dialog"), RADIX("dialog")],
  imports: [
    "Dialog",
    "DialogTrigger",
    "DialogContent",
    "DialogHeader",
    "DialogTitle",
    "DialogDescription",
    "DialogFooter",
    "DialogClose",
  ],
  anatomy: `
<Dialog>
  <DialogTrigger />
  <DialogContent>
    <DialogHeader>
      <DialogTitle />
      <DialogDescription />
    </DialogHeader>
    <DialogFooter>
      <DialogClose />
    </DialogFooter>
  </DialogContent>
</Dialog>`,
  examples: [
    { id: "basic", title: "Formulario en diálogo" },
    { id: "controlled", title: "Controlado", description: "Con `open` y `onOpenChange` puedes cerrarlo tras una acción." },
  ],
  notes: ["`DialogTitle` es obligatorio para lectores de pantalla; si no debe verse, envuélvelo en `sr-only`."],
  api: [
    {
      name: "Dialog",
      extends: "Dialog.Root de Radix",
      props: [
        { name: "open / defaultOpen", type: "boolean" },
        { name: "onOpenChange", type: "(open: boolean) => void" },
        { name: "modal", type: "boolean", default: "true" },
      ],
    },
    {
      name: "DialogContent",
      extends: "Dialog.Content de Radix",
      props: [{ name: "showCloseButton", type: "boolean", default: "true", description: "Botón × en la esquina." }],
    },
    {
      name: "DialogFooter",
      extends: 'React.ComponentProps<"div">',
      props: [{ name: "showCloseButton", type: "boolean", default: "false", description: "Añade un botón «Close» al pie." }],
    },
    { name: "DialogClose", extends: "Dialog.Close de Radix", description: "Cierra el diálogo; úsalo con `asChild`." },
  ],
})
