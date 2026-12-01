import { Blockquote, InlineCode, Lead, List, Muted, P, Small } from "@caeher/ui"

export default function TypographyText() {
  return (
    <div className="w-full max-w-xl">
      <Lead>Diseño y desarrollo aplicaciones web.</Lead>
      <P>
        Este sitio usa <InlineCode>@caeher/ui</InlineCode>, la librería de componentes del portafolio.
      </P>
      <P>Cada pieza se piensa para leerse bien en pantallas grandes y pequeñas.</P>
      <Blockquote className="my-6">«Lo simple primero; lo ingenioso, solo si hace falta.»</Blockquote>
      <List>
        <li>React 19 y TypeScript</li>
        <li>Tailwind CSS v4</li>
        <li>Radix UI</li>
      </List>
      <Muted>Actualizado en noviembre de 2026.</Muted>
      <Small>v0.2.0</Small>
    </div>
  )
}
