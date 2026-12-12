import * as React from "react"
import { lexer, type Token, type Tokens } from "marked"

import { completeMarkdown } from "../../lib/complete-markdown"
import { cn } from "../../lib/utils"
import { AiCitation, AiCodeBlock, type AiSource } from "./blocks"
import { AiStreamingContext } from "./shared"

type AiResponseProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Texto en Markdown (GFM). Puede estar incompleto mientras llega. */
  children?: string
  /** Cierra el Markdown a medias y muestra el cursor. Dentro de `AiMessage` hereda su `streaming`. */
  streaming?: boolean
  /** Convierte `[1]`, `[2]`… en citas enlazadas a estas fuentes. */
  sources?: AiSource[]
  /** Carga las imágenes del Markdown. Por defecto son enlaces: una imagen remota puede filtrar datos en su URL. */
  allowImages?: boolean
  /** Sustituye un bloque de código (diagramas, fórmulas…). Devuelve `undefined` para usar `AiCodeBlock`. */
  renderCode?: (code: string, language: string) => React.ReactNode | undefined
}

type RenderOptions = Pick<AiResponseProps, "sources" | "allowImages" | "renderCode">

const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"])

/** Descarta `javascript:`, `data:` y similares; admite rutas relativas. */
function isSafeUrl(href: string) {
  try {
    return SAFE_PROTOCOLS.has(new URL(href, "https://relative.invalid").protocol)
  } catch {
    return false
  }
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " " }

const decode = (text: string) => text.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_, name: string) => ENTITIES[name]!)

function renderText(text: string, sources: AiSource[] | undefined): React.ReactNode {
  if (!sources?.length) return decode(text)
  // Con un grupo de captura, los índices impares son los números de cita
  return text.split(/\[(\d+)\]/).map((part, i) => {
    if (i % 2 === 0) return decode(part)
    const source = sources[Number(part) - 1]
    if (!source || !isSafeUrl(source.url)) return `[${part}]`
    return <AiCitation key={i} n={Number(part)} title={source.title} href={source.url} />
  })
}

function Anchor({ href, title, children }: { href: string; title?: string | null; children: React.ReactNode }) {
  if (!isSafeUrl(href)) return <>{children}</>
  return (
    <a
      href={href}
      title={title ?? undefined}
      target={href.startsWith("#") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className="font-medium text-brand-foreground underline decoration-1 underline-offset-[3px] hover:decoration-2"
    >
      {children}
    </a>
  )
}

function renderInline(tokens: Token[] | undefined, options: RenderOptions): React.ReactNode {
  return tokens?.map((token, i) => {
    switch (token.type) {
      case "strong":
        return <strong key={i}>{renderInline(token.tokens, options)}</strong>
      case "em":
        return <em key={i}>{renderInline(token.tokens, options)}</em>
      case "del":
        return <del key={i}>{renderInline(token.tokens, options)}</del>
      case "codespan":
        return <code key={i} className="rounded-sm bg-tag px-1.5 py-px font-mono text-[0.87em] text-tag-foreground">{token.text}</code>
      case "br":
        return <br key={i} />
      case "link":
        return (
          // Sin citas dentro de un enlace: no se pueden anidar
          <Anchor key={i} href={token.href} title={token.title}>{renderInline(token.tokens, { ...options, sources: undefined })}</Anchor>
        )
      case "image":
        return options.allowImages && isSafeUrl(token.href) ? (
          <img key={i} src={token.href} alt={token.text} title={token.title ?? undefined} loading="lazy" className="my-1 max-w-full rounded-lg" />
        ) : (
          <Anchor key={i} href={token.href} title={token.title}>{token.text || token.href}</Anchor>
        )
      case "html":
        // El HTML se muestra como texto, nunca se interpreta
        return /^<br\s*\/?>$/i.test(token.raw.trim()) ? <br key={i} /> : token.raw
      case "escape":
        return token.text
      case "checkbox":
        return null
      default:
        return (
          <React.Fragment key={i}>
            {"tokens" in token && token.tokens ? renderInline(token.tokens, options) : renderText("text" in token ? token.text : token.raw, options.sources)}
          </React.Fragment>
        )
    }
  })
}

const HEADING = [
  "text-xl/7 font-semibold",
  "text-lg/7 font-semibold",
  "text-base/6 font-semibold",
  "text-[15px]/6 font-semibold",
  "text-[15px]/6 font-medium",
  "text-sm/6 font-medium",
]

function renderList(list: Tokens.List, options: RenderOptions) {
  const Comp = list.ordered ? "ol" : "ul"
  return (
    <Comp
      start={list.ordered && list.start !== 1 && list.start !== "" ? list.start : undefined}
      className={cn("m-0 flex flex-col gap-1.5 pl-5 marker:text-text-dim", list.ordered ? "list-decimal" : "list-disc")}
    >
      {list.items.map((item, i) => (
        <li key={i} className={cn("pl-1", item.task && "-ml-5 flex list-none items-start gap-2")}>
          {item.task && <input type="checkbox" checked={!!item.checked} readOnly disabled aria-label={item.text} className="mt-[7px] accent-primary" />}
          <div className={cn("[&>:not(:first-child)]:mt-1.5", item.task ? "min-w-0 flex-1" : "contents")}>{renderBlocks(item.tokens, options)}</div>
        </li>
      ))}
    </Comp>
  )
}

function renderBlock(token: Token, options: RenderOptions): React.ReactNode {
  switch (token.type) {
    case "space":
    case "def":
    case "checkbox":
      return null
    case "heading": {
      // Empieza en h3: el título de la página es de la aplicación
      const Comp = `h${Math.min(6, token.depth + 2)}` as "h3"
      return <Comp className={cn("mt-2 text-foreground first:mt-0", HEADING[token.depth - 1])}>{renderInline(token.tokens, options)}</Comp>
    }
    case "paragraph":
      return <p data-md="">{renderInline(token.tokens, options)}</p>
    case "code": {
      const language = /^\S+/.exec(token.lang ?? "")?.[0] ?? ""
      return options.renderCode?.(token.text, language) ?? <AiCodeBlock code={token.text} language={language || "text"} />
    }
    case "blockquote":
      return (
        <blockquote className="m-0 flex flex-col gap-2 border-l-2 border-border-strong pl-4 text-muted-foreground">
          {renderBlocks(token.tokens ?? [], options)}
        </blockquote>
      )
    case "list":
      return renderList(token as Tokens.List, options)
    case "hr":
      return <hr className="my-1 border-border" />
    case "table": {
      const table = token as Tokens.Table
      return (
        <div tabIndex={0} role="region" aria-label="Tabla" className="overflow-x-auto rounded-[10px] border border-border-card focus-visible:outline-2 focus-visible:outline-ring">
          <table className="w-full border-collapse text-sm/5">
            <thead className="bg-muted text-foreground">
              <tr>
                {table.header.map((cell, i) => (
                  <th key={i} scope="col" className="px-3 py-2 text-left font-medium" style={{ textAlign: cell.align ?? undefined }}>{renderInline(cell.tokens, options)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, r) => (
                <tr key={r} className="border-t border-border">
                  {row.map((cell, i) => (
                    <td key={i} className="px-3 py-2 align-top" style={{ textAlign: cell.align ?? undefined }}>{renderInline(cell.tokens, options)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    case "html":
      return <p data-md="" className="whitespace-pre-wrap">{token.raw.trim()}</p>
    default:
      // Texto de un elemento de lista
      return <span>{renderInline("tokens" in token && token.tokens ? token.tokens : [token], options)}</span>
  }
}

function renderBlocks(tokens: Token[], options: RenderOptions) {
  return tokens.map((token, i) => <React.Fragment key={i}>{renderBlock(token, options)}</React.Fragment>)
}

type BlockProps = RenderOptions & { token: Token; links: number }

/** Mientras llega la respuesta solo cambia el último bloque; los demás no se repiten. */
const Block = React.memo(
  function Block({ token, sources, allowImages, renderCode }: BlockProps) {
    return renderBlock(token, { sources, allowImages, renderCode })
  },
  (a, b) =>
    a.token.type === b.token.type && a.token.raw === b.token.raw && a.links === b.links &&
    a.sources === b.sources && a.allowImages === b.allowImages && a.renderCode === b.renderCode
)

/** Cursor al final del último párrafo, título o elemento de lista. */
const STREAMING =
  "[&>:is(p,h3,h4,h5,h6):last-child]:after:content-[''] [&>:is(ul,ol):last-child>li:last-child]:after:content-[''] " +
  "[&>:is(p,h3,h4,h5,h6):last-child]:after:caeher-caret [&>:is(ul,ol):last-child>li:last-child]:after:caeher-caret"

/** Respuesta del modelo en Markdown, preparada para streaming y sin interpretar HTML. */
function AiResponse({ children = "", streaming, sources, allowImages = false, renderCode, className, ...props }: AiResponseProps) {
  const inherited = React.useContext(AiStreamingContext)
  const active = streaming ?? inherited
  const { tokens, links } = React.useMemo(() => {
    const list = lexer(active ? completeMarkdown(children) : children)
    return { tokens: list.filter((token) => token.type !== "space" && token.type !== "def"), links: Object.keys(list.links).length }
  }, [children, active])

  return (
    <div
      data-slot="ai-response"
      className={cn("flex min-w-0 flex-col gap-3 text-[15px]/[25px] [overflow-wrap:anywhere] text-secondary-foreground [&_strong]:font-semibold [&_strong]:text-foreground", active && STREAMING, className)}
      {...props}
    >
      {tokens.map((token, i) => (
        <Block key={i} token={token} links={links} sources={sources} allowImages={allowImages} renderCode={renderCode} />
      ))}
    </div>
  )
}

export { AiResponse }
export type { AiResponseProps }
