import { Tip } from "@caeher/ui"

export default function TipFollow() {
  return (
    <Tip followCursor delay={0} content="320 de 500 horas">
      <button type="button" aria-label="Horas de servicio social: 320 de 500" className="h-10 w-full max-w-md cursor-default overflow-hidden rounded-md bg-muted">
        <span className="block h-full w-[64%] bg-primary" />
      </button>
    </Tip>
  )
}
