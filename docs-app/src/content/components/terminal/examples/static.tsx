import { Terminal, TerminalCommand, TerminalOutput } from "@caeher/ui"

export default function TerminalStatic() {
  return (
    <Terminal animated={false} title="pruebas" className="max-w-xl">
      <TerminalCommand>npm test</TerminalCommand>
      <TerminalOutput tone="success">✓ expediente.test.ts</TerminalOutput>
      <TerminalOutput tone="warning">! sesion.test.ts (lento)</TerminalOutput>
      <TerminalOutput tone="error">✗ horas.test.ts</TerminalOutput>
    </Terminal>
  )
}
