import { CheckIcon, SparklesIcon } from "lucide-react"
import { Badge, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@caeher/ui"

const plans = [
  { name: "Starter", price: "$0", description: "Para empezar y probar tus ideas.", features: ["3 proyectos", "Analítica básica", "Soporte de comunidad"], action: "Empezar gratis" },
  { name: "Pro", price: "$18", description: "Todo lo que necesitas para crecer.", features: ["Proyectos ilimitados", "Analítica avanzada", "Soporte prioritario"], action: "Elegir Pro", popular: true },
  { name: "Equipo", price: "$48", description: "Colaboración y controles para tu equipo.", features: ["Todo lo de Pro", "Asientos para 10 personas", "Permisos y auditoría"], action: "Contactar ventas" },
]

export default function PricingBlock() {
  return (
    <section className="rounded-xl bg-muted/20 px-4 py-10 sm:px-8"><header className="mx-auto mb-8 max-w-xl text-center"><Badge variant="outline"><SparklesIcon /> Precios simples</Badge><h2 className="mt-4 text-3xl font-medium tracking-tight">Un plan para cada etapa</h2><p className="mt-2 text-sm text-muted-foreground">Empieza gratis y cambia de plan cuando tu equipo esté listo.</p></header>
      <div className="mx-auto grid max-w-5xl gap-4 @md:grid-cols-3">{plans.map((plan) => <Card key={plan.name} className={`relative gap-5 ${plan.popular ? "border-ring shadow-lg shadow-black/10" : ""}`}>
        {plan.popular && <Badge className="absolute -top-2.5 right-5" variant="gold">Más elegido</Badge>}
        <CardHeader><CardTitle>{plan.name}</CardTitle><CardDescription>{plan.description}</CardDescription><div className="pt-3"><strong className="text-4xl font-medium">{plan.price}</strong><span className="text-sm text-muted-foreground"> / mes</span></div></CardHeader>
        <CardContent className="grid gap-3 text-sm">{plan.features.map((feature) => <p key={feature} className="flex items-center gap-2 text-muted-foreground"><CheckIcon className="size-4 text-foreground" />{feature}</p>)}</CardContent>
        <CardFooter className="mt-auto"><Button variant={plan.popular ? "default" : "outline"} className="w-full">{plan.action}</Button></CardFooter>
      </Card>)}</div>
      <p className="mt-5 text-center text-xs text-muted-foreground">Todos los planes incluyen cifrado y cancelación en cualquier momento.</p>
    </section>
  )
}
