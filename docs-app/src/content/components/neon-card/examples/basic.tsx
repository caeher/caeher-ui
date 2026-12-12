import { NeonCard } from "@caeher/ui"

export default function NeonCardBasic() {
  return (
    <div className="grid w-full max-w-2xl gap-10 p-4 sm:grid-cols-2">
      <NeonCard className="grid content-center gap-2 text-center">
        <p className="text-lg font-semibold">Beca de excelencia</p>
        <p className="text-sm text-muted-foreground">Cubre matrícula y materiales durante un año.</p>
      </NeonCard>
      <NeonCard colors={["var(--info)", "#7be0c3"]} className="grid content-center gap-2 text-center">
        <p className="text-lg font-semibold">Intercambio</p>
        <p className="text-sm text-muted-foreground">Un semestre en una universidad aliada.</p>
      </NeonCard>
    </div>
  )
}
