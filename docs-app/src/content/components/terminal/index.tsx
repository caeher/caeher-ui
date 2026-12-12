import { defineDoc } from "../types"

export default defineDoc({
  source: ["src/components/caeher/terminal.tsx"],
  links: [{ label: "Inspirado en UI Thing", href: "https://uithing.com/goodies/terminal" }, { label: "Magic UI", href: "https://magicui.design/docs/components/terminal" }],
  imports: ["Terminal", "TerminalCommand", "TerminalOutput"],
  anatomy: `<Terminal title="bash">
  <TerminalCommand>npm i @caeher/ui</TerminalCommand>
  <TerminalOutput tone="success">Listo</TerminalOutput>
</Terminal>`,
  examples: [
    { id: "basic", title: "Secuencia animada", description: "Cada línea espera a la anterior. Empieza al entrar en pantalla." },
    { id: "static", title: "Sin animación", description: "`animated={false}` muestra todo desde el principio." },
  ],
  notes: ["Las líneas deben ser hijos directos de `Terminal`.", "El texto completo está siempre en la página y reserva su espacio: el contenido no salta. Con `prefers-reduced-motion` aparece de una vez."],
  api: [
    {
      name: "Terminal",
      props: [
        { name: "title", type: "React.ReactNode", default: '"Terminal"' },
        { name: "animated", type: "boolean", default: "true" },
      ],
    },
    {
      name: "TerminalCommand",
      props: [
        { name: "children", type: "string", required: true },
        { name: "prompt", type: "string", default: '"$"' },
        { name: "speed", type: "number", default: "45", description: "Milisegundos por carácter." },
      ],
    },
    {
      name: "TerminalOutput",
      props: [
        { name: "tone", type: '"default" | "muted" | "success" | "warning" | "error"', default: '"default"' },
        { name: "delay", type: "number", default: "350", description: "Pausa en ms antes de la línea siguiente." },
      ],
    },
  ],
})
