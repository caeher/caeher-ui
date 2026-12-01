import { Link, useParams } from "react-router"
import { CodeBlock } from "../components/CodeBlock"
import { DocSection } from "../components/DocSection"
import { PageHeader } from "../components/PageHeader"
import { COMPONENT_DEMOS } from "../content/component-demos"
import { COMPONENT_PAGES, componentPath, findComponentPage } from "../lib/registry"
import { NotFoundPage } from "./NotFoundPage"

function importSnippet(exports: string[]) {
  if (exports.length <= 3) return `import { ${exports.join(", ")} } from "@caeher/ui"`
  return `import {\n${exports.map((e) => `  ${e},`).join("\n")}\n} from "@caeher/ui"`
}

export function ComponentPage() {
  const { slug } = useParams()
  const page = findComponentPage(slug)
  const Demo = slug ? COMPONENT_DEMOS[slug] : undefined
  if (!page || !Demo) return <NotFoundPage />

  const index = COMPONENT_PAGES.indexOf(page)
  const prev = COMPONENT_PAGES[index - 1]
  const next = COMPONENT_PAGES[index + 1]

  return (
    <article>
      <PageHeader eyebrow={page.category} title={page.title} description={page.description} status={page.status}>
        <nav aria-label="En esta página" className="flex gap-4 font-mono text-xs text-text-dim">
          <a href="#ejemplo" className="hover:text-foreground">
            Ejemplo
          </a>
          <a href="#uso" className="hover:text-foreground">
            Uso
          </a>
        </nav>
      </PageHeader>
      <DocSection title="Ejemplo">
        <div className="rounded-lg border border-border-card p-6">
          <Demo key={page.slug} />
        </div>
      </DocSection>
      <DocSection title="Uso">
        <CodeBlock>{importSnippet(page.exports)}</CodeBlock>
      </DocSection>
      <nav aria-label="Paginación" className="flex justify-between gap-4 pt-8 text-sm">
        {prev ? (
          <Link to={componentPath(prev.slug)} className="text-muted-foreground hover:text-foreground">
            ← {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={componentPath(next.slug)} className="text-muted-foreground hover:text-foreground">
            {next.title} →
          </Link>
        )}
      </nav>
    </article>
  )
}
