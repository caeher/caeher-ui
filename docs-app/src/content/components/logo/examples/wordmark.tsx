import { Wordmark } from "@caeher/ui"

export default function LogoWordmark() {
  return (
    <div className="grid justify-items-center gap-5">
      <Wordmark href="#" />
      <Wordmark href="#" logo />
      <Wordmark href="#" logo name={false} aria-label="Inicio" />
    </div>
  )
}
