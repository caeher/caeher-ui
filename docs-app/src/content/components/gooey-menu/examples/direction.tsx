import { LinkIcon, MailIcon, PrinterIcon, Share2Icon } from "lucide-react"
import { GooeyMenu } from "@caeher/ui"

const items = [
  { label: "Copiar enlace", icon: <LinkIcon /> },
  { label: "Enviar por correo", icon: <MailIcon /> },
  { label: "Imprimir", icon: <PrinterIcon /> },
]

export default function GooeyMenuDirection() {
  return (
    <div className="w-full max-w-xs">
      <GooeyMenu items={items} label="Compartir" icon={<Share2Icon />} direction="right" defaultOpen />
    </div>
  )
}
