import { Input, Label } from "@caeher/ui"

export default function InputFile() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="picture">Foto</Label>
      <Input id="picture" type="file" accept="image/*" />
    </div>
  )
}
