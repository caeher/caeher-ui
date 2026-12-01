import { Marquee } from "@caeher/ui"

export default function MarqueeBasic() {
  return (
    <div className="grid w-full gap-4">
      <Marquee items={["React", "TypeScript", "Laravel", "Tailwind CSS", "Radix UI", "Vite"]} />
      <Marquee speed={18} gap={24} items={["Diseño", "·", "Código", "·", "Open source", "·"]} />
    </div>
  )
}
