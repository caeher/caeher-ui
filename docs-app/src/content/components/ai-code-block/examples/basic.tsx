import { AiCodeBlock } from "@caeher/ui"

const code = `import { Button } from "@caeher/ui"

export function Save() {
  // Botón principal del formulario
  return <Button type="submit">Guardar</Button>
}`

export default function AiCodeBlockBasic() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <AiCodeBlock code={code} language="tsx" filename="save.tsx" showLineNumbers />
      <AiCodeBlock code="npm i @caeher/ui" language="bash" />
    </div>
  )
}
