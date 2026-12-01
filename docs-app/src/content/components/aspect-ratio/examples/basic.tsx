import { AspectRatio } from "@caeher/ui"

export default function AspectRatioBasic() {
  return (
    <div className="grid w-full max-w-lg grid-cols-[2fr_1fr] items-start gap-4">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-lg border border-border-card bg-muted">
        <div className="grid size-full place-items-center font-mono text-xs text-text-dim">16 / 9</div>
      </AspectRatio>
      <AspectRatio ratio={1} className="overflow-hidden rounded-lg border border-border-card bg-muted">
        <div className="grid size-full place-items-center font-mono text-xs text-text-dim">1 / 1</div>
      </AspectRatio>
    </div>
  )
}
