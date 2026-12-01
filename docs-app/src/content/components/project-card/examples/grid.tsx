import { ProjectCard } from "@caeher/ui"

const projects = [
  { num: "01", kind: "LIBRERÍA", title: "Caeher UI", tags: ["React", "Tailwind"], from: "#2a2a26", to: "#4c4c40" },
  { num: "02", kind: "APP WEB", title: "Panel de facturas", tags: ["Laravel", "Inertia"], from: "#262a2a", to: "#3c4c4c" },
]

export default function ProjectCardGrid() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {projects.map((p) => (
        <ProjectCard
          key={p.num}
          href="#"
          num={p.num}
          kind={p.kind}
          title={p.title}
          tags={p.tags}
          cta="Ver caso"
          visual={<div className="size-full" style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }} />}
        />
      ))}
    </div>
  )
}
