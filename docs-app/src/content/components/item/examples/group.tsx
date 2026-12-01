import * as React from "react"
import { Plus } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@caeher/ui"

const people = [
  { name: "Ana Rivera", email: "ana@caeher.com" },
  { name: "Luis Pérez", email: "luis@caeher.com" },
  { name: "Marta Gómez", email: "marta@caeher.com" },
]

export default function ItemGroupDemo() {
  return (
    <ItemGroup className="w-full max-w-md rounded-lg border border-border-card">
      {people.map((person, i) => (
        <React.Fragment key={person.email}>
          {i > 0 && <ItemSeparator />}
          <Item>
            <ItemMedia>
              <Avatar>
                <AvatarFallback>{person.name.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{person.name}</ItemTitle>
              <ItemDescription>{person.email}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="icon-sm" variant="ghost" aria-label={`Invitar a ${person.name}`}>
                <Plus />
              </Button>
            </ItemActions>
          </Item>
        </React.Fragment>
      ))}
    </ItemGroup>
  )
}
