import { Button, confetti } from "@caeher/ui"

export default function ConfettiBasic() {
  return <Button onClick={(e) => void confetti({ origin: e.currentTarget })}>Finalizar servicio social</Button>
}
