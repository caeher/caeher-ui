import { Icon, ICON_NAMES } from "@caeher/ui"

export default function IconSet() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-4 gap-2 sm:grid-cols-7">
      {ICON_NAMES.map((name) => (
        <div key={name} className="grid justify-items-center gap-1.5 rounded-md border border-border bg-card px-1 py-3">
          <Icon name={name} />
          <span className="truncate font-mono text-[10px] text-subtle-foreground">{name}</span>
        </div>
      ))}
    </div>
  )
}
