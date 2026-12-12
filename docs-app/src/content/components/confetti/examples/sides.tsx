import { Button, confetti } from "@caeher/ui"

export default function ConfettiSides() {
  const celebrate = () => {
    void confetti({ angle: 60, origin: { x: 0, y: 0.7 }, velocity: 38 })
    void confetti({ angle: 120, origin: { x: 1, y: 0.7 }, velocity: 38 })
  }
  return (
    <Button variant="outline" onClick={celebrate}>
      Celebrar graduación
    </Button>
  )
}
