import { Ripple } from "@caeher/ui"

export default function RippleSurface() {
  return (
    <button type="button" className="relative grid h-48 w-full max-w-sm cursor-pointer place-items-center rounded-xl border border-border-card bg-card text-sm">
      Pulsa en cualquier punto
      <Ripple color="var(--primary)" opacity={0.2} duration={900} />
    </button>
  )
}
