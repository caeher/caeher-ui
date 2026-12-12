import { Card, CardContent, CardHeader, CardTitle, StatusBadge, Stepper } from "@caeher/ui"

export default function StepperBasic() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Seguimiento de tu servicio social</CardTitle>
      </CardHeader>
      <CardContent>
        <Stepper
          steps={[
            { label: "Solicitud enviada", description: "12/02/2026", status: "complete" },
            { label: "Carta de aceptación", description: "Organización: Alcaldía de San Salvador", status: "complete" },
            { label: "Revisión de coordinación", description: "Asignada al equipo de revisión", status: "current", aside: <StatusBadge status="en_revision" size="sm" /> },
            { label: "Ejecución de horas", description: "500 horas", status: "upcoming" },
            { label: "Constancia final", status: "upcoming" },
          ]}
        />
      </CardContent>
    </Card>
  )
}
