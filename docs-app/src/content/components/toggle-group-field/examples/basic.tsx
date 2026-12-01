import { ToggleGroupField } from "@caeher/ui"

export default function ToggleGroupFieldBasic() {
  return (
    <ToggleGroupField
      label="Vista"
      hint="Cómo se muestran los proyectos"
      defaultValue="list"
      options={[
        { value: "list", label: "Lista" },
        { value: "grid", label: "Cuadrícula" },
        { value: "board", label: "Tablero" },
      ]}
    />
  )
}
