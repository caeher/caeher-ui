import { RichTextEditor } from "@caeher/ui/rich-text-editor"

export default function RichTextEditorFooter() {
  return (
    <div className="grid w-full max-w-2xl gap-4">
      <RichTextEditor label="Observaciones" toolbar={false} placeholder="Añade observaciones…" footer={(editor) => `${editor.getText().length} caracteres`} />
      <RichTextEditor label="Resolución" toolbar={false} disabled defaultValue="<p>Solicitud <strong>aprobada</strong>.</p>" />
    </div>
  )
}
