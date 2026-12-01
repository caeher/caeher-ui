import { AtSign } from "lucide-react"
import { TextField } from "@caeher/ui"

export default function TextFieldAddons() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <TextField label="Usuario" startAddon={<AtSign />} placeholder="caeher" />
      <TextField label="Peso" endAddon="kg" inputMode="decimal" placeholder="0" />
      <TextField label="Dominio" startAddon="https://" endAddon=".com" placeholder="caeher" />
    </div>
  )
}
