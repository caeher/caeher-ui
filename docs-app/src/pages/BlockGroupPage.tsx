import * as React from "react"
import { Navigate, useLocation, useParams } from "react-router"
import { BlockPreview } from "../components/BlockPreview"
import { ComponentPreview } from "../components/ComponentPreview"
import { DocSection } from "../components/DocSection"
import { PageFooter } from "../components/PageFooter"
import { PageHeader } from "../components/PageHeader"
import { BLOCK_GROUPS, blockFile, blocksOf, RETIRED_GROUP, retiredGroupTarget, type BlockEntry } from "../lib/blocks"
import { sectionId } from "../lib/sections"
import { NotFoundPage } from "./NotFoundPage"

const modules = import.meta.glob<{ default: React.ComponentType }>("../content/blocks/*/*.tsx")
const sources = import.meta.glob<string>("../content/blocks/*/*.tsx", { query: "?raw", import: "default" })

type LoadedBlock = BlockEntry & { Component: React.ComponentType; code: string }

const cache = new Map<string, Promise<LoadedBlock[]>>()

/** Carga el grupo entero a la vez: así las anclas no se desplazan al llegar cada bloque. */
function loadGroup(group: string) {
  let promise = cache.get(group)
  if (!promise) {
    promise = Promise.all(
      blocksOf(group).map(async (block) => {
        const path = `../content/blocks/${blockFile(block)}`
        const [module, code] = await Promise.all([modules[path](), sources[path]()])
        return { ...block, Component: module.default, code }
      })
    )
    // Un fallo de red no debe quedar guardado
    promise.catch(() => cache.delete(group))
    cache.set(group, promise)
  }
  return promise
}

function GroupBlocks({ group }: { group: string }) {
  const [state, setState] = React.useState<{ group: string; blocks?: LoadedBlock[]; error?: boolean }>({ group })
  React.useEffect(() => {
    let active = true
    loadGroup(group).then(
      (blocks) => active && setState({ group, blocks }),
      () => active && setState({ group, error: true })
    )
    return () => {
      active = false
    }
  }, [group])
  if (state.group === group && state.error) return <p role="alert" className="py-8 text-sm text-destructive">No se pudieron cargar los bloques. Recarga la página.</p>
  if (state.group !== group || !state.blocks) return <div className="min-h-[60vh]" aria-busy="true" />
  return state.blocks.map(({ slug, title, description, Component, code }) => (
    <DocSection key={slug} title={title}>
      <p className="text-sm text-muted-foreground">{description}</p>
      <ComponentPreview code={code} align="start" background="plain" minHeight={200} resettable={false}>
        <BlockPreview title={title}>
          <Component />
        </BlockPreview>
      </ComponentPreview>
    </DocSection>
  ))
}

export function BlockGroupPage() {
  const { group: slug } = useParams()
  const { hash } = useLocation()
  const group = BLOCK_GROUPS.find((item) => item.slug === slug)
  if (slug === RETIRED_GROUP) return <Navigate to={retiredGroupTarget(hash)} replace />
  if (!group) return <NotFoundPage />
  return (
    <article key={group.slug}>
      <PageHeader trail={[{ label: "Bloques", to: "/blocks" }]} title={group.title} description={group.description} />
      <nav aria-label="Bloques de esta página" className="pt-6">
        <ul className="flex flex-wrap gap-2">
          {blocksOf(group.slug).map((block) => (
            <li key={block.slug}>
              <a href={`#${sectionId(block.title)}`} className="inline-flex rounded-full border border-border-card px-3 py-1 text-[13px] text-muted-foreground no-underline transition-colors hover:border-input hover:text-foreground">
                {block.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <GroupBlocks group={group.slug} />
      <PageFooter title={group.title} sourcePath={`docs-app/src/content/blocks/${group.slug}`} />
    </article>
  )
}
