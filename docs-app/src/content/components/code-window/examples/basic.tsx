import { CodeWindow } from "@caeher/ui"

export default function CodeWindowBasic() {
  return (
    <CodeWindow
      className="w-full max-w-xl"
      files={["hero.tsx"]}
      statusLeft="main"
      statusRight="TypeScript"
      caret
      lines={[
        "// Cristian Escalante",
        "export const developer = {",
        '  name: "Cristian",',
        '  stack: ["React", "Laravel"],',
        "  openSource: true,",
        "}",
      ]}
    />
  )
}
