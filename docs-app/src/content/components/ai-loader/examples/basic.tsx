import { AiLoader } from "@caeher/ui"

const VARIANTS = ["shimmer", "caret", "dots", "ring", "skeleton"] as const

export default function AiLoaderBasic() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      {VARIANTS.map((variant) => (
        <div key={variant} className="grid grid-cols-[80px_1fr] items-center gap-4">
          <span className="font-mono text-xs text-text-dim">{variant}</span>
          <AiLoader variant={variant} />
        </div>
      ))}
    </div>
  )
}
