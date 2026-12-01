import { AiAttachment } from "@caeher/ui"

export default function AiAttachmentBasic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <AiAttachment name="informe.pdf" size="1,2 MB" onRemove={() => {}} />
      <AiAttachment type="image" name="captura.png" src="https://github.com/shadcn.png" onRemove={() => {}} />
      <AiAttachment name="datos.csv" size="820 KB" progress={45} />
      <AiAttachment name="video.mov" error="Formato no admitido" onRemove={() => {}} />
    </div>
  )
}
