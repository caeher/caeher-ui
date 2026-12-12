import { NoiseOverlay, WaveBackground, type WaveBackgroundProps } from "@caeher/ui"

const PALETTES: { label: string; colors: WaveBackgroundProps["colors"] }[] = [
  { label: "caeher", colors: "caeher" },
  { label: "aurora", colors: "aurora" },
  { label: "ocean", colors: "ocean" },
  { label: "sunset", colors: "sunset" },
  { label: "propia", colors: ["var(--info)", "var(--success)", "var(--success-subtle)"] },
]

export default function WaveBackgroundPalettes() {
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
      {PALETTES.map(({ label, colors }) => (
        <div key={label} className="fx-surface grid h-48 place-items-center rounded-xl border bg-card">
          <WaveBackground colors={colors} bands={2.5} />
          <NoiseOverlay layer="under" />
          <span className="font-mono text-sm">{label}</span>
        </div>
      ))}
    </div>
  )
}
