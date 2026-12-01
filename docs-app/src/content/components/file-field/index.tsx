import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/inputs.tsx"],
  imports: ["FileField"],
  anatomy: `<FileField label="Adjuntos" dropzone multiple accept="image/*" onFilesChange={setFiles} />`,
  examples: [
    { id: "basic", title: "Input de archivo" },
    { id: "dropzone", title: "Zona de arrastrar y soltar", description: "Con `dropzone` se muestra la lista de archivos con su tamaño y botón para quitarlos." },
  ],
  api: [
    {
      name: "FileField",
      extends: 'React.ComponentProps<"input"> (salvo type, value y size)',
      props: [
        ...FIELD_BASE_PROPS,
        { name: "onFilesChange", type: "(files: File[]) => void" },
        { name: "dropzone", type: "boolean", default: "false" },
        { name: "dropzoneText", type: "React.ReactNode" },
        { name: "multiple / accept", type: "boolean / string", description: "Atributos nativos del input." },
      ],
    },
  ],
})
