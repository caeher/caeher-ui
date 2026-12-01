import * as React from "react"
import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@caeher/ui"

export default function FieldBasic() {
  const [username, setUsername] = React.useState("ca")
  const invalid = username.length < 3
  return (
    <Field data-invalid={invalid || undefined} className="max-w-sm">
      <FieldLabel htmlFor="username">Usuario</FieldLabel>
      <Input
        id="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        aria-invalid={invalid}
        aria-describedby="username-help"
      />
      {invalid ? (
        <FieldError id="username-help">Mínimo 3 caracteres.</FieldError>
      ) : (
        <FieldDescription id="username-help">Será parte de la URL de tu perfil.</FieldDescription>
      )}
    </Field>
  )
}
