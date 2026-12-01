import { ArrowUpRight, BadgeCheck } from "lucide-react"
import { Badge } from "@caeher/ui"

export default function BadgeWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="gold">
        <BadgeCheck />
        Verificado
      </Badge>
      <Badge variant="outline" asChild>
        <a href="https://www.npmjs.com/package/@caeher/ui" target="_blank" rel="noreferrer">
          npm
          <ArrowUpRight />
        </a>
      </Badge>
    </div>
  )
}
