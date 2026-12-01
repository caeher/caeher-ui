import * as React from "react"
import { ScrollArea, Separator } from "@caeher/ui"

const tags = Array.from({ length: 40 }, (_, i) => `v0.${Math.floor(i / 10)}.${i % 10}`).reverse()

export default function ScrollAreaBasic() {
  return (
    <ScrollArea className="h-64 w-48 rounded-md border border-border-card">
      <div className="p-4">
        <h4 className="mb-3 text-sm text-foreground">Versiones</h4>
        {tags.map((tag) => (
          <React.Fragment key={tag}>
            <div className="font-mono text-xs text-muted-foreground">{tag}</div>
            <Separator className="my-2" />
          </React.Fragment>
        ))}
      </div>
    </ScrollArea>
  )
}
