import { NoiseOverlay } from "@caeher/ui"

export default function NoiseOverlayAnimated() {
  return (
    <div className="fx-surface grid h-48 w-full max-w-md place-items-center rounded-xl bg-surface-editor text-surface-editor-foreground">
      <NoiseOverlay animated layer="under" opacity={0.2} size={160} />
      <p className="text-2xl font-semibold tracking-tight">Memoria de labores 2026</p>
    </div>
  )
}
