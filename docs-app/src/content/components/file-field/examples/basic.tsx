import { FileField } from "@caeher/ui"

export default function FileFieldBasic() {
  return <FileField label="Currículum" accept=".pdf" hint="PDF, máximo 5 MB" fieldClassName="w-full max-w-sm" />
}
