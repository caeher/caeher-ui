import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@caeher/ui"

export default function SelectBasic() {
  return (
    <Select>
      <SelectTrigger className="w-56" aria-label="Zona horaria">
        <SelectValue placeholder="Zona horaria" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>América</SelectLabel>
          <SelectItem value="sv">San Salvador (GMT−6)</SelectItem>
          <SelectItem value="mx">Ciudad de México (GMT−6)</SelectItem>
          <SelectItem value="bog">Bogotá (GMT−5)</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Europa</SelectLabel>
          <SelectItem value="mad">Madrid (GMT+1)</SelectItem>
          <SelectItem value="lon" disabled>
            Londres (GMT+0)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
