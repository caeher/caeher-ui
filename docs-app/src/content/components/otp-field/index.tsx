import { defineDoc, FIELD_BASE_PROPS } from "../types"

export default defineDoc({
  source: ["src/components/fields/inputs.tsx"],
  links: [{ label: "input-otp", href: "https://github.com/guilhermerodz/input-otp" }],
  imports: ["OTPField"],
  anatomy: `<OTPField label="Código" length={6} groups={[3, 3]} onComplete={verify} />`,
  examples: [{ id: "basic", title: "Código por grupos", description: "`onComplete` se llama al rellenar todas las casillas." }],
  api: [
    {
      name: "OTPField",
      props: [
        ...FIELD_BASE_PROPS,
        { name: "length", type: "number", default: "6" },
        { name: "groups", type: "number[]", description: "Tamaño de cada grupo, p. ej. `[3, 3]`. Por defecto un solo grupo." },
        { name: "value / defaultValue", type: "string" },
        { name: "onValueChange", type: "(value: string) => void" },
        { name: "onComplete", type: "(value: string) => void" },
        { name: "pattern", type: "string", description: "Caracteres permitidos; por defecto solo dígitos." },
        { name: "name", type: "string" },
      ],
    },
  ],
})
