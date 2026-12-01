import { BadgeCheck, ChevronRight, ShieldAlert } from "lucide-react"
import { Button, Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@caeher/ui"

export default function ItemVariants() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldAlert />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Verificación en dos pasos</ItemTitle>
          <ItemDescription>Protege tu cuenta con un segundo factor.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            Activar
          </Button>
        </ItemActions>
      </Item>
      <Item variant="muted" size="sm" asChild>
        <a href="#">
          <ItemMedia>
            <BadgeCheck className="size-5" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Tu perfil está verificado</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRight className="size-4" />
          </ItemActions>
        </a>
      </Item>
    </div>
  )
}
