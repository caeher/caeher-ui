import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { cn } from "../../lib/utils"
import { Button } from "../ui/button"

/** `streaming` del `AiMessage` que contiene la respuesta. */
const AiStreamingContext = React.createContext(false)

/** Copia texto al portapapeles y devuelve un estado «copiado» temporal. */
function useCopied(): readonly [boolean, (text: string) => void] {
  const [copied, setCopied] = React.useState(false)
  const t = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  React.useEffect(() => () => clearTimeout(t.current), [])
  const copy = (text: string) => {
    void navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    clearTimeout(t.current)
    t.current = setTimeout(() => setCopied(false), 2000)
  }
  return [copied, copy] as const
}

/** Botón de icono pequeño y discreto para barras de acciones. */
function IconButton({ label, className, ...props }: React.ComponentProps<typeof Button> & { label: string }) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      title={label}
      className={cn("size-[30px] text-text-soft aria-pressed:bg-accent aria-pressed:text-ring disabled:opacity-35", className)}
      {...props}
    />
  )
}

const SHIMMER =
  "inline-block bg-[linear-gradient(90deg,var(--text-dim)_0%,var(--text-dim)_35%,var(--foreground)_50%,var(--text-dim)_65%,var(--text-dim)_100%)] bg-[length:250%_100%] bg-clip-text text-sm/[22px] text-transparent animate-[caeher-ai-shim_1.6s_linear_infinite]"

const CARET = "ml-0.5 inline-block h-[1.05em] w-[7px] animate-[caeher-blink_1s_steps(1)_infinite] rounded-[1px] bg-ring align-[-2px]"

const AI_IN = "animate-[caeher-ai-in_200ms_var(--ease-out-caeher)_both]"

const KEYWORDS = new Set(
  "import from export default const let var function return if else for while new class extends await async try catch def print in True False None null true false undefined type interface".split(" ")
)

const TOKEN =
  /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/g

/** Resaltado mínimo de sintaxis (comentarios, cadenas, números, palabras clave). */
function highlight(code: string, lang = "ts"): React.ReactNode[] {
  if (lang === "bash" || lang === "sh") {
    return code.split("\n").map((ln, i) => (
      <span key={i}>
        {/^\s*#/.test(ln) ? <span className="text-[#767866]">{ln}</span> : (<><span className="text-[#767866]">$ </span>{ln}</>)}
        {"\n"}
      </span>
    ))
  }
  const out: React.ReactNode[] = []
  let last = 0
  let k = 0
  for (const m of code.matchAll(TOKEN)) {
    const index = m.index ?? 0
    if (index > last) out.push(code.slice(last, index))
    const end = index + m[0].length
    if (m[1]) out.push(<span key={k++} className="text-[#767866]">{m[1]}</span>)
    else if (m[2]) {
      const isKey = lang === "json" && /^\s*:/.test(code.slice(end))
      out.push(<span key={k++} className={isKey ? "text-[#b7c8e6]" : "text-[#9fc2a5]"}>{m[2]}</span>)
    } else if (m[3]) out.push(<span key={k++} className="text-[#d9a0ff]">{m[3]}</span>)
    else if (m[4]) out.push(<span key={k++} className={KEYWORDS.has(m[4]) ? "text-ring" : "text-[#e8b77a]"}>{m[4]}</span>)
    else if (m[5]) out.push(KEYWORDS.has(m[5]) ? <span key={k++} className="text-ring">{m[5]}</span> : m[5])
    last = end
  }
  if (last < code.length) out.push(code.slice(last))
  return out
}

export { AiStreamingContext, useCopied, IconButton, SHIMMER, CARET, AI_IN, highlight, CheckIcon, CopyIcon }
