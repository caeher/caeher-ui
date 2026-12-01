import { AiContext } from "@caeher/ui"

export default function AiContextBasic() {
  return (
    <div className="flex items-center gap-6">
      <AiContext used={42_000} max={200_000} breakdown={[{ label: "Sistema", value: 3_000 }, { label: "Mensajes", value: 39_000 }]} />
      <AiContext used={178_000} max={200_000} />
    </div>
  )
}
