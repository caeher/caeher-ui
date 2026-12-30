import { ArrowRightIcon, PlayIcon } from "lucide-react"
import { AiPlan, Button, HeroSection, NavBar, ProductFrame, Wordmark } from "@caeher/ui"

const links = [
  { label: "Producto", href: "#producto" },
  { label: "Recursos", href: "#recursos" },
  { label: "Precios", href: "#precios" },
]

export default function HeroNavBlock() {
  return (
    <div className="@container overflow-hidden rounded-xl border border-border-card">
      <NavBar
        className="border-border-card px-5 @3xl:px-10"
        linksClassName="hidden @3xl:flex [&_a]:text-muted-foreground [&_a:hover]:text-foreground"
        brand={<Wordmark name="Caeher Studio" logo href="#inicio" />}
        links={links}
        cta={{ label: "Empezar", href: "#empezar" }}
      />
      <HeroSection
        spacing="default"
        title={<>Convierte buenas ideas en <span className="text-ring">grandes productos</span></>}
        description="Diseña, colabora y publica desde un solo espacio. Menos tareas repetidas; más tiempo para construir lo que importa."
        actions={<><Button size="lg">Prueba gratis <ArrowRightIcon /></Button><Button size="lg" variant="outline"><PlayIcon /> Ver presentación</Button></>}
        footnote="Gratis para empezar · Sin tarjeta de crédito"
        media={
          <ProductFrame title="Lanzamiento">
            <div className="p-4 @2xl:p-6">
              <AiPlan
                title="Avance del proyecto"
                steps={[
                  { title: "Investigación", description: "12 entrevistas resumidas", status: "done" },
                  { title: "Diseño de interfaz", description: "Aprobado por el equipo", status: "done" },
                  { title: "Pruebas con usuarios", description: "3 de 5 sesiones", status: "current" },
                  { title: "Publicación", description: "18 de febrero" },
                ]}
              />
            </div>
          </ProductFrame>
        }
      />
    </div>
  )
}
