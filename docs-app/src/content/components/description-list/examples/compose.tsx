import { DescriptionItem, DescriptionList, StatusBadge } from "@caeher/ui"

export default function DescriptionListCompose() {
  return (
    <DescriptionList columns={3} className="w-full max-w-2xl rounded-xl border bg-card p-5">
      <DescriptionItem term="Estado">
        <StatusBadge status="en_revision" />
      </DescriptionItem>
      <DescriptionItem term="Recibido">12/11/2026</DescriptionItem>
      <DescriptionItem term="Responsable">Ing. Martínez</DescriptionItem>
      <DescriptionItem term="Observaciones" span>
        Adjuntar la carta de compromiso firmada por la organización antes del 30 de noviembre.
      </DescriptionItem>
    </DescriptionList>
  )
}
