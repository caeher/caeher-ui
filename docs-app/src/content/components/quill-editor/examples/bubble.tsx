import "quill/dist/quill.bubble.css"
import { QuillEditor } from "@caeher/ui/quill-editor"

export default function QuillEditorBubble() {
  return <QuillEditor className="max-w-2xl" label="Nota" theme="bubble" toolbar="minimal" defaultValue="<p>Selecciona este texto para darle formato.</p>" />
}
