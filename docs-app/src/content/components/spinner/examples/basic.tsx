import { Badge, Button, Spinner } from "@caeher/ui"

export default function SpinnerBasic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6 text-ring" />
      <Button disabled size="sm">
        <Spinner />
        Cargando
      </Button>
      <Badge variant="outline">
        <Spinner />
        Sincronizando
      </Badge>
    </div>
  )
}
