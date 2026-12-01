import { Kbd, KbdGroup } from "@caeher/ui"

export default function KbdBasic() {
  return (
    <div className="grid justify-items-center gap-4 text-sm text-muted-foreground">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
      </KbdGroup>
      <p>
        Pulsa{" "}
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>K</Kbd>
        </KbdGroup>{" "}
        para buscar.
      </p>
    </div>
  )
}
