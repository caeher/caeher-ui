import * as React from "react"
import { EditorContent, useEditor, useEditorState, type Editor, type Extensions } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { Placeholder } from "@tiptap/extensions"
import {
  BoldIcon, CodeIcon, Heading2Icon, Heading3Icon, ItalicIcon, LinkIcon, ListIcon, ListOrderedIcon,
  QuoteIcon, Redo2Icon, StrikethroughIcon, UnderlineIcon, Undo2Icon, UnlinkIcon,
} from "lucide-react"

import { cn } from "../../lib/utils"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover"

type Tool = { label: string; icon: React.ReactNode; active?: [name: string, attrs?: object]; can?: (e: Editor) => boolean; run: (e: Editor) => void }

const TOOLS: Tool[][] = [
  [
    { label: "Deshacer", icon: <Undo2Icon />, can: (e) => e.can().undo(), run: (e) => e.chain().focus().undo().run() },
    { label: "Rehacer", icon: <Redo2Icon />, can: (e) => e.can().redo(), run: (e) => e.chain().focus().redo().run() },
  ],
  [
    { label: "Título", icon: <Heading2Icon />, active: ["heading", { level: 2 }], run: (e) => e.chain().focus().toggleHeading({ level: 2 }).run() },
    { label: "Subtítulo", icon: <Heading3Icon />, active: ["heading", { level: 3 }], run: (e) => e.chain().focus().toggleHeading({ level: 3 }).run() },
  ],
  [
    { label: "Negrita", icon: <BoldIcon />, active: ["bold"], run: (e) => e.chain().focus().toggleBold().run() },
    { label: "Cursiva", icon: <ItalicIcon />, active: ["italic"], run: (e) => e.chain().focus().toggleItalic().run() },
    { label: "Subrayado", icon: <UnderlineIcon />, active: ["underline"], run: (e) => e.chain().focus().toggleUnderline().run() },
    { label: "Tachado", icon: <StrikethroughIcon />, active: ["strike"], run: (e) => e.chain().focus().toggleStrike().run() },
    { label: "Código", icon: <CodeIcon />, active: ["code"], run: (e) => e.chain().focus().toggleCode().run() },
  ],
  [
    { label: "Lista", icon: <ListIcon />, active: ["bulletList"], run: (e) => e.chain().focus().toggleBulletList().run() },
    { label: "Lista numerada", icon: <ListOrderedIcon />, active: ["orderedList"], run: (e) => e.chain().focus().toggleOrderedList().run() },
    { label: "Cita", icon: <QuoteIcon />, active: ["blockquote"], run: (e) => e.chain().focus().toggleBlockquote().run() },
  ],
]

function LinkTool({ editor, active, disabled }: { editor: Editor; active: boolean; disabled: boolean }) {
  const [open, setOpen] = React.useState(false)
  const [href, setHref] = React.useState("")
  const apply = () => {
    const url = href.trim()
    const chain = editor.chain().focus().extendMarkRange("link")
    if (!url) chain.unsetLink().run()
    else {
      const target = /^([a-z][a-z\d+.-]*:|\/|#)/i.test(url) ? url : `https://${url}`
      // Sin selección no hay texto que enlazar: se inserta la propia dirección
      if (editor.state.selection.empty && !active) chain.insertContent({ type: "text", text: url, marks: [{ type: "link", attrs: { href: target } }] }).run()
      else chain.setLink({ href: target }).run()
    }
    setOpen(false)
  }
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        if (next) setHref((editor.getAttributes("link").href as string | undefined) ?? "")
        setOpen(next)
      }}
    >
      <PopoverTrigger asChild>
        <Button type="button" size="icon-sm" variant={active ? "secondary" : "ghost"} aria-label="Enlace" title="Enlace" disabled={disabled}><LinkIcon /></Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="flex w-80 gap-2 p-2">
        <Input
          aria-label="Dirección del enlace"
          placeholder="https://ejemplo.com"
          value={href}
          onChange={(e) => setHref(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter") return
            // No debe enviar el formulario que contiene el editor
            e.preventDefault()
            apply()
          }}
        />
        <Button type="button" onClick={apply}>Aplicar</Button>
        {active && (
          <Button type="button" size="icon" variant="ghost" aria-label="Quitar enlace" onClick={() => { editor.chain().focus().extendMarkRange("link").unsetLink().run(); setOpen(false) }}><UnlinkIcon /></Button>
        )}
      </PopoverContent>
    </Popover>
  )
}

function Toolbar({ editor, disabled }: { editor: Editor; disabled: boolean }) {
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      active: TOOLS.flat().map((tool) => !!tool.active && e.isActive(...tool.active)),
      can: TOOLS.flat().map((tool) => !tool.can || tool.can(e)),
      link: e.isActive("link"),
    }),
  })
  let index = -1
  return (
    <div role="group" aria-label="Formato" className="flex flex-wrap items-center gap-1 border-b border-border p-1.5">
      {TOOLS.map((group, g) => (
        <React.Fragment key={g}>
          {g > 0 && <span aria-hidden className="mx-1 h-5 w-px bg-border" />}
          {group.map((tool) => {
            const i = ++index
            return (
              <Button
                key={tool.label}
                type="button"
                size="icon-sm"
                variant={state.active[i] ? "secondary" : "ghost"}
                aria-label={tool.label}
                aria-pressed={tool.active ? state.active[i] : undefined}
                title={tool.label}
                disabled={disabled || !state.can[i]}
                onClick={() => tool.run(editor)}
              >
                {tool.icon}
              </Button>
            )
          })}
        </React.Fragment>
      ))}
      <LinkTool editor={editor} active={state.link} disabled={disabled} />
    </div>
  )
}

type RichTextEditorProps = Omit<React.ComponentProps<"div">, "children" | "onChange" | "defaultValue"> & {
  /** HTML controlado. */
  value?: string
  defaultValue?: string
  /** Recibe el HTML; vacío si no hay contenido. */
  onChange?: (html: string) => void
  placeholder?: string
  /** Nombre accesible del área de texto. */
  label?: string
  disabled?: boolean
  toolbar?: boolean
  /** Extensiones de Tiptap que se suman a StarterKit y Placeholder. Defínelas fuera del render. */
  extensions?: Extensions
  /** Si se define, añade un campo oculto con el HTML para formularios. */
  name?: string
  /** Contenido bajo el texto (contador, acciones…). */
  footer?: (editor: Editor) => React.ReactNode
}

const getHtml = (editor: Editor) => (editor.isEmpty ? "" : editor.getHTML())

/** Editor de texto enriquecido sobre Tiptap con barra de formato. */
function RichTextEditor({
  value, defaultValue = "", onChange, placeholder = "Escribe aquí…", label = "Texto", disabled = false, toolbar = true, extensions = [], name, footer, className, ...props
}: RichTextEditorProps) {
  const initial = value ?? defaultValue
  const [html, setHtml] = React.useState(initial)
  const emitted = React.useRef(initial)
  const change = React.useRef(onChange)
  change.current = onChange

  const editor = useEditor({
    // Evita diferencias entre el HTML del servidor y el del cliente
    immediatelyRender: false,
    content: initial,
    editable: !disabled,
    extensions: [StarterKit.configure({ link: { openOnClick: false } }), Placeholder.configure({ placeholder }), ...extensions],
    editorProps: { attributes: { role: "textbox", "aria-multiline": "true", "aria-label": label, class: "typeset min-h-32 px-4 py-3 outline-none" } },
    onUpdate: ({ editor: e }) => {
      emitted.current = getHtml(e)
      setHtml(emitted.current)
      change.current?.(emitted.current)
    },
  })

  React.useEffect(() => {
    editor?.setEditable(!disabled, false)
  }, [editor, disabled])

  // Solo reemplaza el contenido si el valor viene de fuera: así no se pierde el cursor al escribir
  React.useEffect(() => {
    if (!editor || value === undefined || value === emitted.current) return
    emitted.current = value
    setHtml(value)
    editor.commands.setContent(value, { emitUpdate: false })
  }, [editor, value])

  return (
    <div
      data-slot="rich-text-editor"
      className={cn(
        "w-full overflow-hidden rounded-lg border border-input bg-card shadow-xs transition-[color,box-shadow] has-[.ProseMirror:focus]:border-ring has-[.ProseMirror:focus]:ring-[3px] has-[.ProseMirror:focus]:ring-ring/50",
        "[&_.is-editor-empty:first-child]:before:pointer-events-none [&_.is-editor-empty:first-child]:before:float-left [&_.is-editor-empty:first-child]:before:h-0 [&_.is-editor-empty:first-child]:before:text-muted-foreground [&_.is-editor-empty:first-child]:before:content-[attr(data-placeholder)]",
        disabled && "opacity-60",
        className
      )}
      {...props}
    >
      {editor ? (
        <>
          {toolbar && <Toolbar editor={editor} disabled={disabled} />}
          <EditorContent editor={editor} />
          {footer && <div className="border-t border-border px-4 py-2 text-xs text-muted-foreground">{footer(editor)}</div>}
        </>
      ) : (
        <div aria-busy="true" className="min-h-44" />
      )}
      {name && <input type="hidden" name={name} value={html} disabled={disabled} />}
    </div>
  )
}

export { RichTextEditor }
export type { RichTextEditorProps }
