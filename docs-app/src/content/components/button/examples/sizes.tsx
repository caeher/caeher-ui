import { Plus } from "lucide-react"
import { Button } from "@caeher/ui"

export default function ButtonSizes() {
  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="xs">xs</Button>
        <Button size="sm">sm</Button>
        <Button>default</Button>
        <Button size="lg">lg</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="icon-sm" variant="outline" aria-label="Añadir">
          <Plus />
        </Button>
        <Button size="icon" variant="outline" aria-label="Añadir">
          <Plus />
        </Button>
        <Button shape="rounded">rounded</Button>
        <Button shape="rounded" variant="outline">
          rounded
        </Button>
      </div>
    </div>
  )
}
