import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/command.tsx"],
  links: [SHADCN("command"), { label: "cmdk", href: "https://github.com/pacocoursey/cmdk" }],
  imports: [
    "Command",
    "CommandDialog",
    "CommandInput",
    "CommandList",
    "CommandEmpty",
    "CommandGroup",
    "CommandItem",
    "CommandShortcut",
    "CommandSeparator",
  ],
  anatomy: `
<Command>
  <CommandInput />
  <CommandList>
    <CommandEmpty />
    <CommandGroup>
      <CommandItem>
        <CommandShortcut />
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
  </CommandList>
</Command>`,
  examples: [
    { id: "basic", title: "En línea" },
    { id: "dialog", title: "Paleta de comandos", description: "`CommandDialog` envuelve el menú en un `Dialog`. Ábrelo con el botón o con Ctrl/⌘ + J." },
  ],
  api: [
    {
      name: "Command",
      extends: "Command de cmdk",
      props: [
        { name: "filter", type: "(value: string, search: string) => number", description: "Puntuación personalizada de coincidencias." },
        { name: "shouldFilter", type: "boolean", default: "true", description: "`false` para filtrar tú mismo (p. ej. búsqueda remota)." },
        { name: "loop", type: "boolean", default: "false", description: "La navegación con flechas vuelve al principio." },
      ],
    },
    {
      name: "CommandDialog",
      extends: "Dialog",
      props: [
        { name: "title", type: "string", default: '"Command Palette"', description: "Título accesible (oculto visualmente)." },
        { name: "description", type: "string", default: '"Search for a command to run..."' },
        { name: "showCloseButton", type: "boolean", default: "true" },
      ],
    },
    {
      name: "CommandItem",
      extends: "Command.Item de cmdk",
      props: [
        { name: "value", type: "string", description: "Texto con el que se filtra; por defecto, el contenido." },
        { name: "keywords", type: "string[]", description: "Alias adicionales para la búsqueda." },
        { name: "onSelect", type: "(value: string) => void" },
        { name: "disabled", type: "boolean" },
      ],
    },
    { name: "CommandGroup", extends: "Command.Group de cmdk", props: [{ name: "heading", type: "React.ReactNode" }] },
    { name: "CommandShortcut", extends: 'React.ComponentProps<"span">', description: "Atajo alineado a la derecha del item." },
  ],
})
