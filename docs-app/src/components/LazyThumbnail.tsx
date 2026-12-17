import * as React from "react"
import { cn } from "../../../src/lib/utils"

type Loader = () => Promise<{ default: React.ComponentType }>

const previews = new Map<Loader, React.LazyExoticComponent<React.ComponentType>>()

function previewOf(load: Loader) {
  let Preview = previews.get(load)
  if (!Preview) previews.set(load, (Preview = React.lazy(load)))
  return Preview
}

/** Miniatura decorativa de una demo: se carga y se monta al acercarse a la pantalla. */
export function LazyThumbnail({ load, className, contentClassName, ...props }: React.ComponentProps<"div"> & { load?: Loader; contentClassName?: string }) {
  const [visible, setVisible] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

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

  const Preview = visible && load ? previewOf(load) : null
  return (
    <div
      ref={ref}
      aria-hidden="true"
      inert
      className={cn("relative grid overflow-hidden rounded-md border border-border-card bg-background", className)}
      {...props}
    >
      {Preview ? (
        <React.Suspense fallback={<span className="size-full animate-pulse bg-muted/30" />}>
          <div className={contentClassName}>
            <Preview />
          </div>
        </React.Suspense>
      ) : (
        <span className="size-full animate-pulse bg-muted/20" />
      )}
    </div>
  )
}
