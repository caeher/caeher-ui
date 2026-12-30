import * as React from "react"
import { Link } from "react-router"
import { DocSection } from "../components/DocSection"
import { LazyThumbnail } from "../components/LazyThumbnail"
import { PageFooter } from "../components/PageFooter"
import { PageHeader } from "../components/PageHeader"
import { BLOCK_GROUPS, BLOCKS, blockFile, blockGroupPath, blocksOf } from "../lib/blocks"
import { sectionId } from "../lib/sections"

const modules = import.meta.glob<{ default: React.ComponentType }>("../content/blocks/*/*.tsx")

/** Índice de bloques. Cada tarjeta conserva el ancla que tenía el bloque en la página única. */
export function BlocksPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Catálogo"
        title="Bloques"
        description={`${BLOCKS.length} composiciones completas para copiar y adaptar, ordenadas en ${BLOCK_GROUPS.length} grupos.`}
        status="beta"
      />
      {BLOCK_GROUPS.map((group) => (
        <DocSection key={group.slug} id={`grupo-${group.slug}`} title={group.title}>
          <p className="max-w-2xl text-sm text-muted-foreground">{group.description}</p>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {blocksOf(group.slug).map((block) => (
              <li
                key={block.slug}
                id={sectionId(block.title)}
                className="relative grid scroll-mt-24 content-start gap-3 rounded-lg border border-border-card p-3 transition-colors duration-200 focus-within:bg-muted/40 hover:border-input hover:bg-muted/40"
              >
                <LazyThumbnail load={modules[`../content/blocks/${blockFile(block)}`]} className="h-40 place-items-start" contentClassName="w-[286%] shrink-0 origin-top-left scale-[0.35]" />
                <div className="grid gap-1 px-1 pb-1">
                  {/* El enlace cubre la tarjeta sin envolverla: los bloques contienen sus propios `<a>`. */}
                  <Link
                    to={`${blockGroupPath(group.slug)}#${sectionId(block.title)}`}
                    className="rounded-sm text-sm text-foreground no-underline after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
                  >
                    {block.title}
                  </Link>
                  <p className="text-xs leading-relaxed text-muted-foreground">{block.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </DocSection>
      ))}
      <PageFooter title="Bloques" sourcePath="docs-app/src/lib/blocks.ts" />
    </article>
  )
}
