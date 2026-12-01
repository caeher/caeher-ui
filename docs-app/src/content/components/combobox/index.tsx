import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/combobox.tsx"],
  links: [SHADCN("combobox"), { label: "Base UI", href: "https://base-ui.com/react/components/combobox" }],
  imports: [
    "Combobox",
    "ComboboxInput",
    "ComboboxContent",
    "ComboboxEmpty",
    "ComboboxList",
    "ComboboxItem",
    "ComboboxChips",
    "ComboboxChip",
    "ComboboxChipsInput",
    "ComboboxValue",
    "useComboboxAnchor",
  ],
  anatomy: `
<Combobox items={items}>
  <ComboboxInput />
  <ComboboxContent>
    <ComboboxEmpty />
    <ComboboxList>
      {(item) => <ComboboxItem value={item} />}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`,
  examples: [
    { id: "basic", title: "Autocompletado" },
    { id: "multiple", title: "Múltiple con chips", description: "`useComboboxAnchor` alinea la lista con el contenedor de chips." },
  ],
  notes: ["Para un campo completo con etiqueta, ayuda y error usa `ComboboxField` o `MultiSelectField`."],
  api: [
    {
      name: "Combobox",
      extends: "Combobox.Root de Base UI",
      props: [
        { name: "items", type: "T[]", description: "Opciones; se filtran según lo escrito." },
        { name: "value / defaultValue", type: "T | T[]" },
        { name: "onValueChange", type: "(value) => void" },
        { name: "multiple", type: "boolean", default: "false" },
        { name: "autoHighlight", type: "boolean", default: "false", description: "Resalta el primer resultado al filtrar." },
      ],
    },
    {
      name: "ComboboxInput",
      extends: "Combobox.Input de Base UI",
      props: [
        { name: "showTrigger", type: "boolean", default: "true", description: "Botón con chevron para abrir la lista." },
        { name: "showClear", type: "boolean", default: "false", description: "Botón para limpiar el valor." },
      ],
    },
    {
      name: "ComboboxContent",
      extends: "Combobox.Popup de Base UI",
      props: [
        { name: "side", type: '"top" | "bottom" | "left" | "right"', default: '"bottom"' },
        { name: "align", type: '"start" | "center" | "end"', default: '"start"' },
        { name: "anchor", type: "Ref<HTMLElement>", description: "Elemento al que se alinea (ver `useComboboxAnchor`)." },
      ],
    },
    { name: "ComboboxList", description: "Acepta una función `(item) => ReactNode` que se llama por cada opción visible." },
    { name: "ComboboxChips / ComboboxChip / ComboboxChipsInput", description: "Contenedor, chip y campo para el modo `multiple`." },
  ],
})
