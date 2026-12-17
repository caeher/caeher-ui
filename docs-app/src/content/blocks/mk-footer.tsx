import * as React from "react"
import { AnnouncementBar, Button, MarketingFooter, Wordmark } from "@caeher/ui"

const columns = [
  { title: "Producto", links: [{ label: "Prestaciones", href: "#prestaciones" }, { label: "Precios", href: "#precios" }, { label: "Novedades", href: "#novedades" }] },
  { title: "Recursos", links: [{ label: "Guías", href: "#guias" }, { label: "Plantillas", href: "#plantillas" }, { label: "Estado", href: "#estado" }] },
  { title: "Estudio", links: [{ label: "Equipo", href: "#equipo" }, { label: "Empleo", href: "#empleo" }, { label: "Contacto", href: "#contacto" }] },
  { title: "Legal", links: [{ label: "Privacidad", href: "#privacidad" }, { label: "Términos", href: "#terminos" }] },
]

export default function MarketingFooterBlock() {
  const [visible, setVisible] = React.useState(true)
  return (
    <div className="overflow-hidden rounded-xl border border-border-card">
      {visible ? (
        <AnnouncementBar onDismiss={() => setVisible(false)} action={<Button size="xs" variant="outline">Reservar plaza</Button>}>
          <strong className="font-medium">Caeher Live 2027</strong> <span className="text-text-soft">· 18 de febrero, en línea</span>
        </AnnouncementBar>
      ) : (
        <div className="p-3 text-center"><Button size="sm" variant="ghost" onClick={() => setVisible(true)}>Mostrar aviso otra vez</Button></div>
      )}
      <div className="h-24 bg-card" aria-hidden />
      <MarketingFooter
        brand={<Wordmark name="Caeher Studio" logo href="#inicio" />}
        description="El espacio de trabajo para equipos que diseñan y construyen productos."
        columns={columns}
        bottom={<><span>© 2026 Caeher. Todos los derechos reservados.</span><span>Hecho en El Salvador</span></>}
      />
    </div>
  )
}
