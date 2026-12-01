import * as React from "react"
import { Button, Logo } from "@caeher/ui"

export default function LogoAnimated() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="grid justify-items-center gap-4">
      <Logo key={key} variant="lockup" size={40} animated />
      <Button size="xs" variant="outline" onClick={() => setKey((k) => k + 1)}>
        Repetir
      </Button>
    </div>
  )
}
