import { Code2 } from "lucide-react"
import { ProjectCard } from "@caeher/ui"

export default function ProjectCardBasic() {
  return (
    <div className="w-full max-w-md">
      <ProjectCard
        href="https://github.com/caeher"
        external
        num="01"
        kind="OPEN SOURCE"
        icon={<Code2 />}
        title="React Tiptap Editor"
        description="Editor de texto enriquecido para React con extensiones y barra configurable."
        tags={["React", "TypeScript", "Tiptap"]}
      />
    </div>
  )
}
