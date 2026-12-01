import * as React from "react"
import { CodeWindow } from "@caeher/ui"

const FILES: Record<string, string[]> = {
  "button.tsx": ['import { Button } from "@caeher/ui"', "", "export const Save = () => <Button>Guardar</Button>"],
  "theme.css": ['@import "@caeher/ui/theme.css";', "", ":root {", "  --ring: #c9a15a;", "}"],
}

export default function CodeWindowFiles() {
  const [file, setFile] = React.useState("button.tsx")
  return (
    <CodeWindow
      className="w-full max-w-xl"
      title="caeher-ui"
      files={Object.keys(FILES)}
      activeFile={file}
      onFileChange={setFile}
      lines={FILES[file]}
      statusRight={file.endsWith(".css") ? "CSS" : "TSX"}
    />
  )
}
