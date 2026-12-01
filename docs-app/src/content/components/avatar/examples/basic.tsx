import { Avatar, AvatarFallback, AvatarImage } from "@caeher/ui"

export default function AvatarBasic() {
  return (
    <div className="flex items-center justify-center gap-4">
      <Avatar size="sm">
        <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="/no-existe.png" alt="Cristian Escalante" />
        <AvatarFallback>CE</AvatarFallback>
      </Avatar>
    </div>
  )
}
