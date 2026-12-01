import * as React from "react"
import { Link } from "react-router"
import { componentPath, type ComponentEntry } from "../lib/registry"
import { StatusBadge } from "./StatusBadge"

const exampleModules = import.meta.glob<{ default: React.ComponentType }>("../content/components/*/examples/*.tsx")

function findPreview(slug: string) {
  const path = Object.keys(exampleModules).find((item) => item.startsWith(`../content/components/${slug}/examples/`))
  return path ? React.lazy(exampleModules[path]) : null
}

const previews = new Map<string, React.LazyExoticComponent<React.ComponentType> | null>()

function ComponentThumbnail({ page }: { page: ComponentEntry }) {
  const [visible, setVisible] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)
  const Preview = React.useMemo(() => {
    if (!previews.has(page.slug)) previews.set(page.slug, findPreview(page.slug))
    return previews.get(page.slug)
  }, [page.slug])

  React.useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: "120px" })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-component-thumbnail={page.slug}
      aria-hidden="true"
      inert
      className="relative grid h-36 place-items-center overflow-hidden rounded-md border border-border-card bg-background"
    >
      {visible && Preview ? (
        <React.Suspense fallback={<span className="size-full animate-pulse bg-muted/30" />}>
          <div className="flex w-[147%] origin-center scale-[0.68] justify-center [&>*]:w-full">
            <Preview />
          </div>
        </React.Suspense>
      ) : (
        <span className="size-full animate-pulse bg-muted/20" />
      )}
    </div>
  )
}

export function ComponentCard({ page }: { page: ComponentEntry }) {
  return (
    <Link
      to={componentPath(page.slug)}
      className="grid content-start gap-3 rounded-lg border border-border-card p-3 no-underline transition-colors hover:bg-muted/40"
    >
      <ComponentThumbnail page={page} />
      <span className="grid gap-1 px-1 pb-1">
        <span className="flex items-center gap-2 text-sm text-foreground">
          {page.title} <StatusBadge status={page.status} />
        </span>
        <span className="text-xs leading-relaxed text-muted-foreground">{page.description}</span>
      </span>
    </Link>
  )
}
