import { Separator } from "@caeher/ui"

export default function SeparatorBasic() {
  return (
    <div className="w-full max-w-xs">
      <div className="grid gap-1">
        <h4 className="text-sm text-foreground">Caeher UI</h4>
        <p className="text-xs text-muted-foreground">Design system de código abierto.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Componentes</span>
        <Separator orientation="vertical" />
        <span>Bloques</span>
      </div>
    </div>
  )
}
