import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/sonner.tsx"],
  links: [SHADCN("sonner"), { label: "Sonner", href: "https://sonner.emilkowal.ski/toast" }],
  imports: ["Toaster"],
  anatomy: `
// Una vez, en la raíz de la app
<Toaster />

// En cualquier parte
toast("Mensaje", { description, action })`,
  examples: [
    { id: "basic", title: "Tipos de toast", description: "`toast` se importa de `sonner`, que se instala con el paquete." },
    { id: "promise", title: "Promesa y acción" },
  ],
  api: [
    {
      name: "Toaster",
      extends: "Toaster de Sonner",
      description: "Con los iconos y colores del tema.",
      props: [
        { name: "position", type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"', default: '"bottom-right"' },
        { name: "richColors", type: "boolean", default: "false" },
        { name: "closeButton", type: "boolean", default: "false" },
        { name: "duration", type: "number", default: "4000" },
      ],
    },
    {
      name: "toast",
      description: "Función de `sonner`: `toast()`, `toast.success()`, `toast.error()`, `toast.info()`, `toast.warning()`, `toast.loading()` y `toast.promise()`.",
    },
  ],
})
