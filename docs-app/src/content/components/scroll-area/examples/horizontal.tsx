import { ScrollArea, ScrollBar } from "@caeher/ui"

const works = ["Atardecer", "Montaña", "Bosque", "Costa", "Ciudad", "Desierto"]

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea className="w-full max-w-sm rounded-md border border-border-card whitespace-nowrap">
      <div className="flex w-max gap-4 p-4">
        {works.map((work) => (
          <figure key={work} className="shrink-0">
            <div className="h-32 w-28 rounded-md bg-muted" />
            <figcaption className="pt-2 text-xs text-muted-foreground">{work}</figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
