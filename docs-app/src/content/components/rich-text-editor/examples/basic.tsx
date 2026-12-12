import * as React from "react"
import { RichTextEditor } from "@caeher/ui/rich-text-editor"

export default function RichTextEditorBasic() {
  const [html, setHtml] = React.useState("<h2>Plan de trabajo</h2><p>Describe los <strong>objetivos</strong> y las actividades:</p><ul><li>Diagnóstico</li><li>Talleres</li></ul>")
  return <RichTextEditor className="max-w-2xl" label="Plan de trabajo" value={html} onChange={setHtml} />
}
