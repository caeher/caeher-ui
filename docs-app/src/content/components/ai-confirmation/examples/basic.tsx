import { AiConfirmation } from "@caeher/ui"

export default function AiConfirmationBasic() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <AiConfirmation title="¿Crear el pull request?" description="Se abrirá un PR desde `feat/docs` hacia `main`." />
      <AiConfirmation
        title="¿Borrar 12 archivos?"
        description="Esta acción no se puede deshacer."
        destructive
        approveLabel="Borrar"
        approvedText="Archivos borrados"
      />
    </div>
  )
}
