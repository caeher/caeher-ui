import { cn, Tabs, TabsList, TabsTrigger } from "@caeher/ui"
import { PACKAGE_MANAGERS, toPackageManager, usePackageManager, type PackageManager } from "../lib/package-manager"
import { HighlightedCode } from "./CodeBlock"
import { CopyButton } from "./CopyButton"

type PackageManagerCommandProps = {
  /** Comando escrito con npm (`npm i …`, `npm i -D …`, `npx …`); se traduce al gestor elegido. */
  command: string
  className?: string
}

/**
 * Bloque de comando con pestañas npm / pnpm / yarn / bun.
 * La elección se guarda en `localStorage` y se aplica a todos los bloques.
 */
export function PackageManagerCommand({ command, className }: PackageManagerCommandProps) {
  const [manager, setManager] = usePackageManager()
  const code = toPackageManager(command, manager)

  return (
    <div className={cn("min-w-0 overflow-hidden rounded-lg border border-border-card bg-card/60", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-border-card pr-2 pl-1">
        <Tabs value={manager} onValueChange={(value) => setManager(value as PackageManager)}>
          <TabsList variant="line" aria-label="Gestor de paquetes" className="h-9">
            {PACKAGE_MANAGERS.map((pm) => (
              <TabsTrigger key={pm} value={pm} className="px-2.5 font-mono text-xs">
                {pm}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <CopyButton value={code} label="Copiar comando" />
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-xs leading-relaxed text-foreground">
        <code>
          <HighlightedCode code={code} lang="bash" prompt />
        </code>
      </pre>
    </div>
  )
}
