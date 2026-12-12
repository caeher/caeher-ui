import { Particles, pathShape } from "@caeher/ui"

const graduation = pathShape(["M2 9 L12 4 L22 9 L12 14 Z", "M6 11.5 V16 C8 19 16 19 18 16 V11.5", "M22 9 V15"], {
  viewBox: "0 0 24 24",
  stroke: 1,
})

const star = pathShape("M12 2 L15.1 8.3 L22 9.3 L17 14.1 L18.2 21 L12 17.8 L5.8 21 L7 14.1 L2 9.3 L8.9 8.3 Z")

export default function ParticlesIcon() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <Particles shape={graduation} count={3000} scatter={0.5} radius={40} aria-label="Birrete" />
      <Particles shape={star} count={3000} radius={40} color="var(--primary)" accentColor="var(--foreground)" aria-label="Estrella" />
    </div>
  )
}
