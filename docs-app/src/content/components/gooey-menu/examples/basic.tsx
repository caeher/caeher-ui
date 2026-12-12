import { FileUpIcon, MessageSquareIcon, UserPlusIcon } from "lucide-react"
import { toast } from "sonner"
import { GooeyMenu } from "@caeher/ui"

const items = [
  { label: "Subir documento", icon: <FileUpIcon />, onSelect: () => toast("Subir documento") },
  { label: "Invitar estudiante", icon: <UserPlusIcon />, onSelect: () => toast("Invitar estudiante") },
  { label: "Nuevo mensaje", icon: <MessageSquareIcon />, onSelect: () => toast("Nuevo mensaje") },
]

export default function GooeyMenuBasic() {
  return (
    <div className="flex h-64 w-full items-end justify-end">
      <GooeyMenu items={items} label="Crear" />
    </div>
  )
}
