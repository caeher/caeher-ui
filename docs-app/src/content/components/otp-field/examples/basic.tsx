import * as React from "react"
import { OTPField } from "@caeher/ui"

export default function OTPFieldBasic() {
  const [error, setError] = React.useState<string>()
  return (
    <OTPField
      label="Código de verificación"
      hint="Prueba con 123456"
      groups={[3, 3]}
      error={error}
      onValueChange={() => setError(undefined)}
      onComplete={(code) => setError(code === "123456" ? undefined : "Código incorrecto")}
    />
  )
}
