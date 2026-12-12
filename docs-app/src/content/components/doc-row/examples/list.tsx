import { DownloadIcon, EyeIcon } from "lucide-react"
import { Button, DocList, DocRow, StatusBadge } from "@caeher/ui"

export default function DocRowList() {
  return (
    <DocList className="w-full max-w-lg">
      <DocRow
        name="Carta de aceptación — Alcaldía de San Salvador.pdf"
        meta="PDF · 240 KB · subido el 12/02/2026"
        actions={
          <>
            <Button variant="ghost" size="icon-sm" aria-label="Ver"><EyeIcon /></Button>
            <Button variant="ghost" size="icon-sm" aria-label="Descargar"><DownloadIcon /></Button>
          </>
        }
      />
      <DocRow name="Plan de trabajo.docx" meta="DOCX · 88 KB" actions={<StatusBadge status="observado" size="sm" />} />
      <DocRow name="Informe final.pdf" meta="Pendiente de subir" actions={<Button size="sm" variant="outline">Subir</Button>} />
    </DocList>
  )
}
