import { SearchIcon } from "lucide-react"
import { Avatar, AvatarFallback, Badge, BorderBeam, Kbd, ProductFrame, Progress, StatCard, StatusBadge } from "../../../../src"

const ROWS = [
  { id: "LN-204", owner: "Ana Rivas", initials: "AR", status: "en_revision", progress: 64 },
  { id: "LN-198", owner: "Luis Mejía", initials: "LM", status: "aprobado", progress: 100 },
  { id: "LN-195", owner: "Sofía Cruz", initials: "SC", status: "borrador", progress: 28 },
  { id: "LN-191", owner: "Diego Paz", initials: "DP", status: "observado", progress: 45 },
] as const

/**
 * Composición estática para el hero: un espacio de proyecto armado con
 * componentes reales de la librería (StatCard, StatusBadge, Progress…).
 * Es decorativa: el contenido no es interactivo y se oculta a lectores de pantalla.
 */
export function HeroPreview() {
  return (
    <ProductFrame title="studio.caeher.dev / lanzamiento" aria-hidden className="pointer-events-none relative select-none">
      <BorderBeam size={120} duration={9} />
      <BorderBeam size={120} duration={9} delay={4.5} colorFrom="var(--brand-foreground)" colorTo="var(--foreground)" />
      <div className="grid gap-4 bg-background p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="grid gap-1">
            <p className="font-mono text-[10px] tracking-[0.7px] text-text-dim uppercase">Proyecto</p>
            <p className="text-[17px] tracking-[-0.4px] text-foreground">Entregas del lanzamiento</p>
          </div>
          <div className="hidden h-8 items-center gap-2 rounded-full border border-input px-3 text-xs text-text-dim sm:flex">
            <SearchIcon className="size-3.5" />
            Buscar
            <Kbd className="ml-4">⌘K</Kbd>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Entregas" value="128" trend={{ value: "+12 %", direction: "up" }} sub="esta semana" />
          <StatCard label="Revisión" value="3,4 h" trend={{ value: "−0,8 h", direction: "down", positive: true }} sub="tiempo medio" />
        </div>

        <div className="overflow-hidden rounded-lg border border-border-card bg-card text-[13px]">
          <div className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 border-b border-border-card px-3 py-2 font-mono text-[10px] tracking-[0.7px] text-text-dim uppercase sm:grid-cols-[4.5rem_1fr_8.5rem_4.5rem]">
            <span>ID</span>
            <span>Responsable</span>
            <span>Estado</span>
            <span className="hidden sm:block">Avance</span>
          </div>
          {ROWS.map((row) => (
            <div key={row.id} className="grid h-10 grid-cols-[4.5rem_1fr_auto] items-center gap-3 border-b border-border-card px-3 last:border-b-0 sm:grid-cols-[4.5rem_1fr_8.5rem_4.5rem]">
              <span className="tabular text-xs text-text-dim">{row.id}</span>
              <span className="flex min-w-0 items-center gap-2">
                <Avatar className="size-5">
                  <AvatarFallback className="bg-tag text-[9px] text-tag-foreground">{row.initials}</AvatarFallback>
                </Avatar>
                <span className="truncate text-foreground">{row.owner}</span>
              </span>
              <span>
                <StatusBadge status={row.status} />
              </span>
              <Progress value={row.progress} className="hidden h-1 sm:block" />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[11px] text-text-dim">
          <span>4 de 128 entregas</span>
          <Badge variant="gold">Sincronizado</Badge>
        </div>
      </div>
    </ProductFrame>
  )
}
