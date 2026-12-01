import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/field.tsx"],
  links: [SHADCN("field")],
  imports: [
    "Field",
    "FieldLabel",
    "FieldDescription",
    "FieldError",
    "FieldGroup",
    "FieldSet",
    "FieldLegend",
    "FieldSeparator",
    "FieldContent",
    "FieldTitle",
  ],
  anatomy: `
<FieldSet>
  <FieldLegend />
  <FieldDescription />
  <FieldGroup>
    <Field orientation="vertical">
      <FieldLabel />
      <Input />
      <FieldDescription />
      <FieldError />
    </Field>
    <FieldSeparator />
    <Field orientation="horizontal">
      <Checkbox />
      <FieldContent>
        <FieldTitle />
        <FieldDescription />
      </FieldContent>
    </Field>
  </FieldGroup>
</FieldSet>`,
  examples: [
    { id: "basic", title: "Campo con ayuda y error" },
    { id: "fieldset", title: "Fieldset con grupos", description: "Combina primitivas de formulario: `Input`, `Checkbox`, `Switch`…" },
  ],
  notes: [
    "Son las piezas de bajo nivel. Los componentes de **Campos** (`TextField`, `SelectField`…) ya resuelven etiqueta, ayuda, error y accesibilidad.",
    "Marca el control con `aria-invalid` y el `Field` con `data-invalid` para el estilo de error.",
  ],
  api: [
    {
      name: "Field",
      extends: 'React.ComponentProps<"div">',
      props: [{ name: "orientation", type: '"vertical" | "horizontal" | "responsive"', default: '"vertical"' }],
    },
    { name: "FieldLabel", extends: "Label" },
    { name: "FieldDescription", extends: 'React.ComponentProps<"p">' },
    {
      name: "FieldError",
      extends: 'React.ComponentProps<"div">',
      props: [{ name: "errors", type: "Array<{ message?: string } | undefined>", description: "Lista de errores (p. ej. de react-hook-form); los hijos tienen prioridad." }],
    },
    { name: "FieldSet / FieldLegend", extends: "fieldset / legend", props: [{ name: "variant (FieldLegend)", type: '"legend" | "label"', default: '"legend"' }] },
    { name: "FieldGroup", extends: 'React.ComponentProps<"div">', description: "Apila campos con separación uniforme." },
    { name: "FieldSeparator", extends: 'React.ComponentProps<"div">', description: "Línea con texto opcional en el centro." },
    { name: "FieldContent / FieldTitle", extends: 'React.ComponentProps<"div">', description: "Texto junto a un control horizontal." },
  ],
})
