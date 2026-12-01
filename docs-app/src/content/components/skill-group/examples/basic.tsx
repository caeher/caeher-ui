import { SkillGroup } from "@caeher/ui"

export default function SkillGroupBasic() {
  return (
    <div className="grid w-full max-w-md gap-5">
      <SkillGroup label="Frontend" items={["React", "TypeScript", "Tailwind CSS", "Vite"]} />
      <SkillGroup label="Backend" items={["Laravel", "PHP", "Node.js", "PostgreSQL"]} />
      <SkillGroup label="Herramientas" items={["Git", "Docker", "Figma"]} />
    </div>
  )
}
