import { defineDoc, SHADCN } from "../types"

export default defineDoc({
  source: ["src/components/ui/input-otp.tsx"],
  links: [SHADCN("input-otp"), { label: "input-otp", href: "https://github.com/guilhermerodz/input-otp" }],
  imports: ["InputOTP", "InputOTPGroup", "InputOTPSlot", "InputOTPSeparator"],
  anatomy: `
<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
  </InputOTPGroup>
</InputOTP>`,
  examples: [{ id: "basic", title: "Seis dígitos", description: "Solo acepta dígitos con `pattern`; pega el código completo de una vez." }],
  notes: ["`OTPField` añade etiqueta, ayuda y error, y genera los grupos con `groups={[3, 3]}`."],
  api: [
    {
      name: "InputOTP",
      extends: "OTPInput de input-otp",
      props: [
        { name: "maxLength", type: "number", required: true },
        { name: "value / onChange", type: "string / (value: string) => void" },
        { name: "pattern", type: "string", description: "Regex de caracteres permitidos, p. ej. `REGEXP_ONLY_DIGITS`." },
        { name: "onComplete", type: "(value: string) => void" },
        { name: "containerClassName", type: "string" },
      ],
    },
    { name: "InputOTPSlot", extends: 'React.ComponentProps<"div">', props: [{ name: "index", type: "number", required: true }] },
    { name: "InputOTPGroup / InputOTPSeparator", extends: 'React.ComponentProps<"div">' },
  ],
})
