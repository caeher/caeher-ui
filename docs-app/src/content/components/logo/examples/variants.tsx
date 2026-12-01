import { Logo } from "@caeher/ui"

export default function LogoVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <Logo variant="mark" size={40} />
      <Logo variant="lockup" size={32} />
      <Logo variant="mono" size={40} />
      <Logo variant="mark" size={40} ink="var(--ring)" accent="var(--foreground)" />
    </div>
  )
}
