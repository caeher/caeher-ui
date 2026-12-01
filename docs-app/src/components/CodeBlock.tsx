import { cn } from "@caeher/ui"
import { highlight } from "../lib/highlight"
import { CopyButton } from "./CopyButton"

type CodeBlockProps = {
  children: string
  label?: string
  lang?: "tsx" | "bash"
  /** Muestra el botón de copiar (por defecto sí). */
  copy?: boolean
  className?: string
  /** Clases del `<pre>` (p. ej. alto máximo con scroll). */
  preClassName?: string
}

export function CodeBlock({ children, label, lang = "tsx", copy = true, className, preClassName }: CodeBlockProps) {
  return (
    <div className={cn("grid gap-2", className)}>
      {label && <h3 className="font-mono text-xs uppercase tracking-wider text-text-dim">{label}</h3>}
      <div className="group/code relative min-w-0">
        <pre
          className={cn(
            "overflow-x-auto rounded-lg border border-border-card bg-card/60 px-4 py-3 pr-12 font-mono text-xs leading-relaxed text-foreground",
            preClassName
          )}
        >
          <code>{highlight(children, lang)}</code>
        </pre>
        {copy && <CopyButton value={children} className="absolute top-2 right-2" />}
      </div>
    </div>
  )
}
