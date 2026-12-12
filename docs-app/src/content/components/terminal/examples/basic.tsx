import { Terminal, TerminalCommand, TerminalOutput } from "@caeher/ui"

export default function TerminalBasic() {
  return (
    <Terminal title="mi-proyecto" className="max-w-xl">
      <TerminalCommand>npm i @caeher/ui</TerminalCommand>
      <TerminalOutput tone="muted" delay={900}>Resolviendo dependencias…</TerminalOutput>
      <TerminalOutput tone="success">✓ Paquete instalado</TerminalOutput>
      <TerminalCommand>npm run dev</TerminalCommand>
      <TerminalOutput>Servidor listo en http://localhost:5173</TerminalOutput>
    </Terminal>
  )
}
