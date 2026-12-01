import { Button, ButtonGroup, ButtonGroupText, Input } from "@caeher/ui"

export default function ButtonGroupWithInput() {
  return (
    <ButtonGroup className="w-full max-w-sm">
      <ButtonGroupText>https://</ButtonGroupText>
      <Input placeholder="caeher.com" aria-label="Dominio" />
      <Button variant="outline" shape="rounded">
        Ir
      </Button>
    </ButtonGroup>
  )
}
