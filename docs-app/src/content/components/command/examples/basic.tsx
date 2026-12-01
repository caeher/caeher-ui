import { Calculator, Calendar, Settings, Smile, User } from "lucide-react"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@caeher/ui"

export default function CommandBasic() {
  return (
    <Command className="w-full max-w-sm rounded-lg border border-border-card">
      <CommandInput placeholder="Escribe un comando o busca…" />
      <CommandList>
        <CommandEmpty>Sin resultados.</CommandEmpty>
        <CommandGroup heading="Sugerencias">
          <CommandItem>
            <Calendar />
            Calendario
          </CommandItem>
          <CommandItem>
            <Smile />
            Buscar emoji
          </CommandItem>
          <CommandItem disabled>
            <Calculator />
            Calculadora
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Ajustes">
          <CommandItem>
            <User />
            Perfil
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Settings />
            Preferencias
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
