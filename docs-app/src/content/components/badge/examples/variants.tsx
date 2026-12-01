import { Badge } from "@caeher/ui"

export default function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>default</Badge>
      <Badge variant="secondary">secondary</Badge>
      <Badge variant="outline">outline</Badge>
      <Badge variant="solid">solid</Badge>
      <Badge variant="gold">gold</Badge>
      <Badge variant="pill">@caeher/ui</Badge>
      <Badge variant="mono">v0.2.0</Badge>
      <Badge variant="destructive">destructive</Badge>
      <Badge variant="ghost">ghost</Badge>
    </div>
  )
}
