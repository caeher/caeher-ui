import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@caeher/ui"

export default function AvatarGroupDemo() {
  return (
    <div className="flex items-center justify-center gap-8">
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>AN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>LU</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>MA</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+4</AvatarGroupCount>
      </AvatarGroup>
      <Avatar size="lg">
        <AvatarFallback>CE</AvatarFallback>
        <AvatarBadge className="bg-success" />
      </Avatar>
    </div>
  )
}
