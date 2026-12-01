import { CalendarDays } from "lucide-react"
import { Avatar, AvatarFallback, Button, HoverCard, HoverCardContent, HoverCardTrigger } from "@caeher/ui"

export default function HoverCardBasic() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@caeher</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex gap-3">
          <Avatar>
            <AvatarFallback>CE</AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <p className="text-sm text-foreground">Cristian Escalante</p>
            <p className="text-xs text-muted-foreground">Desarrollador web. Construye herramientas open source.</p>
            <p className="flex items-center gap-1.5 pt-1 text-xs text-text-dim">
              <CalendarDays className="size-3.5" />
              En GitHub desde 2016
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
