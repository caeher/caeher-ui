import * as React from "react"
import { ArrowUpRight } from "lucide-react"
import { Navigate, useParams } from "react-router"
import { Badge } from "@caeher/ui"
import { GitHubIcon } from "../components/BrandIcons"
import { CodeBlock } from "../components/CodeBlock"
import { ComponentPreview } from "../components/ComponentPreview"
import { DocSection } from "../components/DocSection"
import { InlineMarkdown } from "../components/Markdown"
import { PageFooter } from "../components/PageFooter"
import { PackageManagerCommand } from "../components/PackageManagerCommand"
import { PageHeader } from "../components/PageHeader"
import { PropsTable } from "../components/PropsTable"
import { loadComponentDoc, type LoadedComponentDoc } from "../content/components/load"
import { componentPath, findComponentPage, LEGACY_COMPONENT_SLUGS, type ComponentEntry } from "../lib/registry"
import { sectionId } from "../lib/sections"
import { sourceUrl } from "../lib/site-links"
import { NotFoundPage } from "./NotFoundPage"

const SECTIONS = ["Anatomía", "Instalación", "Ejemplos", "API Reference"]

function importSnippet(imports: string[], from = "@caeher/ui") {
  if (imports.join(", ").length <= 48) return `import { ${imports.join(", ")} } from "${from}"`
  return `import {\n${imports.map((e) => `  ${e},`).join("\n")}\n} from "${from}"`
}

function fileName(path: string) {
  return path.split("/").pop() ?? path
}

/** Bloque de instalación: paquete, estilos e import del componente. */
function Installation({ imports, importFrom, peers }: { imports: string[]; importFrom?: string; peers?: string[] }) {
  const install = ["npm i @caeher/ui", ...(peers ?? [])].join(" ")
  return (
    <ol className="grid gap-5 [counter-reset:step]">
      {[
        {
          label: peers?.length ? "Instala el paquete y sus dependencias opcionales" : "Instala el paquete",
          content: <PackageManagerCommand command={install} />,
        },
        {
          label: "Importa los estilos una vez, en la raíz de tu app",
          content: <CodeBlock>{'import "@caeher/ui/styles.css"'}</CodeBlock>,
        },
        { label: "Importa el componente", content: <CodeBlock>{importSnippet(imports, importFrom)}</CodeBlock> },
      ].map((step) => (
        <li key={step.label} className="grid gap-2 [counter-increment:step]">
          <p className="flex items-center gap-2 text-sm text-foreground before:flex before:size-5 before:items-center before:justify-center before:rounded-full before:border before:border-border-card before:font-mono before:text-[10px] before:text-text-dim before:content-[counter(step)]">
            {step.label}
          </p>
          {step.content}
        </li>
      ))}
    </ol>
  )
}

function ComponentDocBody({ page, doc }: { page: ComponentEntry; doc: LoadedComponentDoc }) {
  return (
    <article>
      <PageHeader eyebrow={page.category} title={page.title} description={page.description} status={page.status}>
        <div className="flex flex-wrap items-center gap-2">
          {doc.links?.map((link) => (
            <Badge key={link.href} variant="outline" asChild>
              <a href={link.href} target="_blank" rel="noreferrer" className="no-underline hover:text-foreground">
                {link.label}
                <ArrowUpRight aria-hidden />
              </a>
            </Badge>
          ))}
          {doc.source.map((path) => (
            <Badge key={path} variant="outline" asChild>
              <a
                href={sourceUrl(path)}
                target="_blank"
                rel="noreferrer"
                className="no-underline hover:text-foreground"
                title={path}
              >
                <GitHubIcon />
                {doc.source.length > 1 ? fileName(path) : "Ver código fuente"}
              </a>
            </Badge>
          ))}
        </div>
        <nav aria-label="Secciones" className="flex flex-wrap gap-4 font-mono text-xs text-text-dim xl:hidden">
          {SECTIONS.map((title) => (
            <a key={title} href={`#${sectionId(title)}`} className="hover:text-foreground">
              {title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <DocSection title="Anatomía">
        <CodeBlock>{doc.anatomy.trim()}</CodeBlock>
      </DocSection>

      <DocSection title="Instalación">
        <Installation imports={doc.imports} importFrom={doc.importFrom} peers={doc.peers} />
      </DocSection>

      <DocSection title="Ejemplos">
        <div className="grid gap-10">
          {doc.examples.map(({ id, title, description, previewClassName, align, minHeight, background, resettable, Component, code }) => {
            const anchor = `ejemplo-${sectionId(title)}`
            return (
              <section key={id} aria-labelledby={anchor} className="grid gap-3">
                <h3 id={anchor} data-toc className="scroll-mt-20 text-base text-foreground">
                  {title}
                </h3>
                {description && (
                  <p className="max-w-2xl text-sm text-muted-foreground">
                    <InlineMarkdown text={description} />
                  </p>
                )}
                <ComponentPreview
                  code={code}
                  align={align}
                  minHeight={minHeight}
                  background={background}
                  resettable={resettable}
                  className={previewClassName}
                >
                  <Component />
                </ComponentPreview>
              </section>
            )
          })}
        </div>
      </DocSection>

      {doc.notes && doc.notes.length > 0 && (
        <DocSection title="Notas">
          <ul className="grid list-disc gap-2 pl-5 text-sm text-muted-foreground">
            {doc.notes.map((note) => (
              <li key={note}>
                <InlineMarkdown text={note} />
              </li>
            ))}
          </ul>
        </DocSection>
      )}

      <DocSection title="API Reference">
        <div className="grid gap-8">
          {doc.api.map((api) => {
            const anchor = `api-${sectionId(api.name)}`
            return (
              <section key={api.name} aria-labelledby={anchor} className="grid gap-3">
                <h3 id={anchor} data-toc className="scroll-mt-20 font-mono text-sm text-foreground">
                  {api.name}
                </h3>
                {(api.description || api.extends || api.inherits.length > 0) && (
                  <p className="max-w-2xl text-sm text-muted-foreground">
                    {api.description && <InlineMarkdown text={api.description} />}
                    {api.inherits.length > 0 ? (
                      <>
                        {api.description ? " " : ""}Hereda props de{" "}
                        {api.inherits.map((link, index) => (
                          <React.Fragment key={link.href}>
                            {index > 0 && (index === api.inherits.length - 1 ? " y " : ", ")}
                            <a href={link.href} target="_blank" rel="noreferrer" className="text-ring underline-offset-2 hover:underline">
                              {/Element$/.test(link.label) ? (
                                <>
                                  los atributos HTML de <code className="font-mono text-xs">{link.label}</code>
                                </>
                              ) : (
                                link.label
                              )}
                            </a>
                          </React.Fragment>
                        ))}
                        .
                      </>
                    ) : (
                      api.extends && (
                        <>
                          {api.description ? " " : ""}Acepta además las props de{" "}
                          <code className="rounded bg-muted px-1 font-mono text-xs">{api.extends}</code>.
                        </>
                      )
                    )}
                  </p>
                )}
                {(api.props.length > 0 || api.inheritedProps.length > 0) && (
                  <PropsTable props={api.props} inherited={api.inheritedProps} />
                )}
              </section>
            )
          })}
        </div>
      </DocSection>

      <PageFooter title={page.title} sourcePath={`docs-app/src/content/components/${page.slug}/index.tsx`} />
    </article>
  )
}

function LoadedComponentPage({ page }: { page: ComponentEntry }) {
  const doc = React.use(loadComponentDoc(page.slug))
  if (!doc) return <NotFoundPage />
  return <ComponentDocBody key={page.slug} page={page} doc={doc} />
}

export function ComponentPage() {
  const { slug } = useParams()
  const page = findComponentPage(slug)
  const legacy = slug ? LEGACY_COMPONENT_SLUGS[slug] : undefined
  if (legacy) return <Navigate to={componentPath(legacy)} replace />
  if (!page) return <NotFoundPage />
  return <LoadedComponentPage page={page} />
}
