import "quill/dist/quill.snow.css"
import { QuillEditor } from "@caeher/ui/quill-editor"

export default function QuillEditorFull() {
  return <QuillEditor className="max-w-2xl" label="Artículo" toolbar="full" />
}
