import { defineDoc, RADIX, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/alert-dialog.tsx"],
  links: [SHADCN("alert-dialog"), RADIX("alert-dialog")],
  imports: [
    "AlertDialog",
    "AlertDialogTrigger",
    "AlertDialogContent",
    "AlertDialogHeader",
    "AlertDialogMedia",
    "AlertDialogTitle",
    "AlertDialogDescription",
    "AlertDialogFooter",
    "AlertDialogCancel",
    "AlertDialogAction",
  ],
  anatomy: `
<AlertDialog>
  <AlertDialogTrigger />
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogMedia />
      <AlertDialogTitle />
      <AlertDialogDescription />
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel />
      <AlertDialogAction />
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  examples: [
    { id: "basic", title: "Confirmación" },
    {
      id: "destructive",
      title: "Acción destructiva",
      description: 'Tamaño `sm`, icono en `AlertDialogMedia` y acción con `variant="destructive"`.',
    },
  ],
  notes: [
    "A diferencia de `Dialog`, no se cierra al pulsar fuera: el usuario debe elegir una acción.",
    "Al abrir, el foco va a `AlertDialogCancel`, la opción menos peligrosa.",
  ],
  api: [
    {
      name: "AlertDialog",
      extends: "AlertDialog.Root de Radix",
      props: [
        { name: "open / defaultOpen", type: "boolean" },
        { name: "onOpenChange", type: "(open: boolean) => void" },
      ],
    },
    {
      name: "AlertDialogContent",
      extends: "AlertDialog.Content de Radix",
      props: [{ name: "size", type: '"default" | "sm"', default: '"default"' }],
    },
    { name: "AlertDialogMedia", extends: 'React.ComponentProps<"div">', description: "Contenedor para un icono sobre el título." },
    {
      name: "AlertDialogAction / AlertDialogCancel",
      description: "Botones que cierran el diálogo.",
      props: [
        { name: "variant", type: 'ButtonProps["variant"]', default: '"default" / "outline"' },
        { name: "size", type: 'ButtonProps["size"]', default: '"default"' },
      ],
    },
  ],
})
