import * as React from "react"
import { ChevronsUpDown } from "lucide-react"
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@caeher/ui"

export default function CollapsibleBasic() {
  const [open, setOpen] = React.useState(false)
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="grid w-full max-w-xs gap-2">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-foreground">3 repositorios destacados</span>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label={open ? "Ocultar" : "Mostrar"}>
            <ChevronsUpDown />
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="rounded-md border border-border-card px-4 py-2 font-mono text-xs">caeher/caeher-ui</div>
      <CollapsibleContent className="grid gap-2">
        <div className="rounded-md border border-border-card px-4 py-2 font-mono text-xs">caeher/react-tiptap-editor</div>
        <div className="rounded-md border border-border-card px-4 py-2 font-mono text-xs">caeher/portfolio</div>
      </CollapsibleContent>
    </Collapsible>
  )
}
