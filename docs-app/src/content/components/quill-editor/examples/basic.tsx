import "quill/dist/quill.snow.css"
import { QuillEditor } from "@caeher/ui/quill-editor"

export default function QuillEditorBasic() {
  return <QuillEditor className="max-w-2xl" label="Informe" defaultValue="<h2>Informe final</h2><p>Resume los resultados del proyecto.</p>" />
}
