import * as React from "react"
import type Quill from "quill"
import type { QuillOptions } from "quill"

import { cn } from "../../lib/utils"

/** Grupos de controles, como en la opción `toolbar` de Quill. */
type QuillToolbar = (string | Record<string, unknown>)[][]

const TOOLBARS: Record<"minimal" | "essential" | "full", QuillToolbar> = {
  minimal: [["bold", "italic", "underline"], [{ list: "ordered" }, { list: "bullet" }], ["link"]],
  essential: [[{ header: [2, 3, false] }], ["bold", "italic", "underline"], [{ list: "ordered" }, { list: "bullet" }, { align: [] }], ["blockquote", "code-block", "link"], ["clean"]],
  full: [[{ header: [2, 3, 4, false] }], ["bold", "italic", "underline", "strike"], [{ color: [] }, { background: [] }], [{ script: "sub" }, { script: "super" }], [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }, { align: [] }], ["blockquote", "code-block", "link", "image", "video"], ["clean"]],
}

/** Nombres en español de los controles de Quill. */
const LABELS: [selector: string, label: string][] = [
  ["button.ql-bold", "Negrita"], ["button.ql-italic", "Cursiva"], ["button.ql-underline", "Subrayado"], ["button.ql-strike", "Tachado"],
  ["button.ql-list[value=ordered]", "Lista numerada"], ["button.ql-list[value=bullet]", "Lista"],
  ["button.ql-indent[value='-1']", "Reducir sangría"], ["button.ql-indent[value='+1']", "Aumentar sangría"],
  ["button.ql-script[value=sub]", "Subíndice"], ["button.ql-script[value=super]", "Superíndice"],
  ["button.ql-blockquote", "Cita"], ["button.ql-code-block", "Bloque de código"], ["button.ql-link", "Enlace"],
  ["button.ql-image", "Imagen"], ["button.ql-video", "Vídeo"], ["button.ql-clean", "Quitar formato"],
  [".ql-header .ql-picker-label", "Nivel de título"], [".ql-align .ql-picker-label", "Alineación"],
  [".ql-color .ql-picker-label", "Color del texto"], [".ql-background .ql-picker-label", "Color de fondo"],
]

type QuillEditorProps = Omit<React.ComponentProps<"div">, "children" | "onChange" | "defaultValue"> & {
  /** HTML controlado. */
  value?: string
  defaultValue?: string
  /** Recibe el HTML; vacío si no hay contenido. Sanéalo en el servidor antes de mostrarlo. */
  onChange?: (html: string) => void
  placeholder?: string
  /** Nombre accesible del área de texto. */
  label?: string
  disabled?: boolean
  /** Conjunto incluido o configuración de Quill. Se lee al montar. */
  toolbar?: keyof typeof TOOLBARS | QuillToolbar
  /** `bubble` muestra las herramientas al seleccionar texto. Se lee al montar. */
  theme?: "snow" | "bubble"
  /** Módulos adicionales de Quill. Se leen al montar. */
  modules?: QuillOptions["modules"]
  /** Da acceso a la instancia de Quill. */
  onReady?: (quill: Quill) => void
}

/** Editor sobre Quill 2 con el tema Caeher. Importa también `quill/dist/quill.snow.css` (o `quill.bubble.css`). */
function QuillEditor({
  value, defaultValue = "", onChange, placeholder = "Escribe aquí…", label = "Texto", disabled = false, toolbar = "essential", theme = "snow", modules, onReady, className, ...props
}: QuillEditorProps) {
  const host = React.useRef<HTMLDivElement>(null)
  const [quill, setQuill] = React.useState<Quill | null>(null)
  const latest = React.useRef({ value, onChange, onReady })
  latest.current = { value, onChange, onReady }
  const options = React.useRef({ defaultValue, placeholder, toolbar, theme, modules })
  const emitted = React.useRef<string | undefined>(undefined)

  React.useEffect(() => {
    const el = host.current
    if (!el) return
    let cancelled = false
    // Quill usa `document` al cargarse: solo se importa en el navegador
    void import("quill").then(({ default: QuillClass }) => {
      if (cancelled) return
      const { defaultValue: initial, placeholder: text, toolbar: tools, theme: look, modules: extra } = options.current
      const instance = new QuillClass(el.appendChild(document.createElement("div")), {
        theme: look,
        placeholder: text,
        modules: { ...extra, toolbar: typeof tools === "string" ? TOOLBARS[tools] : tools },
      })
      for (const [selector, name] of LABELS)
        el.querySelectorAll(selector).forEach((control) => {
          control.setAttribute("aria-label", name)
          control.setAttribute("title", name)
        })
      const html = latest.current.value ?? initial
      emitted.current = html
      instance.setContents(instance.clipboard.convert({ html }), "silent")
      instance.history.clear()
      instance.on("text-change", () => {
        // `getSemanticHTML` tiene un fallo XSS en Quill 2.0.3; `innerHTML` no pasa por esa conversión
        const next = instance.getLength() <= 1 && !instance.root.querySelector("img, iframe") ? "" : instance.root.innerHTML
        emitted.current = next
        latest.current.onChange?.(next)
      })
      setQuill(instance)
      latest.current.onReady?.(instance)
    })
    return () => {
      cancelled = true
      setQuill(null)
      el.replaceChildren()
    }
  }, [])

  React.useEffect(() => {
    if (!quill) return
    quill.enable(!disabled)
    quill.root.setAttribute("role", "textbox")
    quill.root.setAttribute("aria-multiline", "true")
    quill.root.setAttribute("aria-label", label)
  }, [quill, disabled, label])

  React.useEffect(() => {
    if (!quill || value === undefined || value === emitted.current) return
    emitted.current = value
    quill.setContents(quill.clipboard.convert({ html: value }), "silent")
  }, [quill, value])

  return <div ref={host} data-slot="quill-editor" aria-busy={!quill || undefined} className={cn("caeher-quill min-h-44 w-full", disabled && "opacity-60", className)} {...props} />
}

export { QuillEditor }
export type { QuillEditorProps, QuillToolbar }
