import { Skeleton } from "@caeher/ui"

export default function SkeletonBasic() {
  return (
    <div className="flex items-center gap-4" aria-busy="true" aria-label="Cargando perfil">
      <Skeleton className="size-12 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-4 w-40" />
      </div>
    </div>
  )
}
