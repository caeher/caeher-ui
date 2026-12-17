---
name: caeher-ui
description: Construye interfaces React con la librería de componentes @caeher/ui (design system Caeher sobre shadcn/ui, Radix y Tailwind v4). Úsala cuando el proyecto dependa de @caeher/ui o el usuario pida pantallas, formularios, tablas, páginas de marketing (landing, precios, FAQ), interfaces de tienda (productos, carrito), componentes de portafolio o interfaces de chat/IA con Caeher UI.
---

# Caeher UI (`@caeher/ui`)

Librería de componentes React 19 del design system Caeher, construida sobre shadcn/ui (new-york) con tema oscuro y variantes propias.
Documentación completa: https://caeher.github.io/caeher-ui/ · Versión para LLM: https://caeher.github.io/caeher-ui/llms-full.txt

## Reglas

1. **Importa siempre desde la raíz del paquete**: `import { Button, Card } from "@caeher/ui"`. No uses rutas internas (`@caeher/ui/dist/...`) ni copies componentes de shadcn al proyecto si ya existen en la librería.
2. **Estilos una sola vez en la raíz** de la app (ver "Instalación"). No vuelvas a importarlos en cada componente.
3. **Antes de crear un componente nuevo, busca uno existente** en `references/components.md`. Compón con los existentes en lugar de reescribirlos.
4. **Formularios: usa los `*Field`** (`TextField`, `SelectField`, …) en lugar de armar `Label` + `Input` + mensajes a mano. Ya resuelven ids, `aria-invalid`, `aria-describedby` y `aria-required`.
5. **Colores con tokens semánticos** (`bg-background`, `text-muted-foreground`, `border-border`, `ring-ring`, `var(--primary)`). No escribas hex sueltos.
6. **Usa `cn()`** (exportado por la librería) para combinar `className`.
7. Mantén los textos de interfaz en el idioma del proyecto (los valores por defecto de la librería están en español).

## Instalación

```bash
npm i @caeher/ui react react-dom   # requiere React 19
```

Sin Tailwind en el proyecto — importa la hoja precompilada en la entrada (`src/main.tsx` en Vite, `app/layout.tsx` en Next.js App Router):

```tsx
import "@caeher/ui/styles.css"
```

Con Tailwind v4 — en la hoja global:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "@caeher/ui/theme.css";
@source "../node_modules/@caeher/ui/dist";
```

Ajusta la ruta de `@source` a la ubicación real de `node_modules` respecto al CSS.

## Variantes propias

- `Button` — `variant`: default | primary | secondary | outline | ghost | destructive | link; `size`: default | xs | sm | md | lg | icon*; `shape`: pill (por defecto) | rounded; `asChild` para envolver enlaces.
- `Badge` — default | secondary | outline | solid | gold | pill | mono | destructive.
- `Alert` — default | info | success | warning | destructive.

## Patrones

### Formulario

```tsx
import { Button, SelectField, TextField } from "@caeher/ui"

export function ProfileForm() {
  return (
    <form className="grid max-w-sm gap-4">
      <TextField label="Correo" type="email" hint="Te enviaremos la confirmación" required />
      <SelectField label="País" options={[{ value: "sv", label: "El Salvador" }]} />
      <Button type="submit">Guardar</Button>
    </form>
  )
}
```

Props comunes de los `*Field`: `label`, `hint`, `error` (string o `true` para marcar inválido sin mensaje), `required`, `disabled`, `id`, `orientation` (`"col"` | `"row"`), `labelWidth` (solo `row`), `fieldClassName` (contenedor) y `className` (control). Para un control propio usa `FieldFrame` + `useFieldControl(props)`.

### Tabla de datos

```tsx
import { DataTable, type ColumnDef } from "@caeher/ui"

type User = { name: string; email: string }
const columns: ColumnDef<User>[] = [
  { accessorKey: "name", header: "Nombre" },
  { accessorKey: "email", header: "Correo" },
]

<DataTable data={users} columns={columns} searchable selectable columnToggle pageSize={10} />
```

### Chat / IA (solo capa visual, sin SDK)

```tsx
import { AiConversation, AiMessage, AiPromptInput } from "@caeher/ui"

<AiConversation input={<AiPromptInput status={status} onSubmit={send} onStop={stop} />}>
  {messages.map((m) => (
    <AiMessage key={m.id} role={m.role} streaming={m.streaming}>{m.text}</AiMessage>
  ))}
</AiConversation>
```

Conecta tu propio SDK de modelos; `useStreamText` simula/anima texto en streaming.

### Página de marketing

Las secciones públicas se arman con `MarketingSection` (contenedor `@container` con `tone`: default | muted | brand | inverted) y piezas listas: `HeroSection`, `FeatureGrid`, `BentoGrid`, `PricingTiers`, `TestimonialGrid`, `FaqList`, `CtaPanel`, `MarketingFooter`.

```tsx
import { Button, FeatureGrid, HeroAnnouncement, HeroSection, MarketingHeading, MarketingSection, PricingTiers, ProductFrame } from "@caeher/ui"

<HeroSection
  announcement={<HeroAnnouncement href="#novedades" label="Nuevo">Revisiones con IA</HeroAnnouncement>}
  title="Del boceto al lanzamiento"
  description="Diseño, código y feedback en un solo espacio."
  actions={<Button size="lg">Crear espacio</Button>}
  media={<ProductFrame title="studio.caeher.dev">{/* captura */}</ProductFrame>}
/>
<MarketingSection tone="muted">
  <MarketingHeading eyebrow="Precios" title="Un plan para cada etapa" align="center" />
  <PricingTiers tiers={tiers} />
</MarketingSection>
```

Usa `as="h1"` solo en el título principal (`HeroSection` ya lo hace). `PricingTiers` gestiona el ciclo mensual/anual si no le pasas `billing`.

### Aplicación y comercio

- Paneles de app: `ContentCard` (cabecera, cuerpo y pie), `StackedList` (filas con avatar/ícono, `meta`, `actions`, `href`), `FormSection` (ajustes en dos columnas), `ActionPanel` (`tone="danger"` para acciones destructivas), `GridList`.
- Tienda: `ProductGrid` + `ProductCard` (`product: Product`), `CategoryTile`, `Price` (`compareAt` para rebajas), `RatingStars`, `QuantityStepper`, `CartLineItem` dentro de un `<ul>` y `OrderSummary` (calcula el total; `discount: true` resta). `formatMoney(amount, currency, locale)` formatea importes.

### UI Blocks

Antes de maquetar una pantalla completa, revisa los bloques en https://caeher.github.io/caeher-ui/blocks (marketing, aplicación, comercio y pantallas como login, dashboard, ajustes o chat). Copia su código y adáptalo.

### Tema

Sobrescribe tokens después de importar el tema, conservando el contraste fondo/primer plano:

```css
:root {
  --primary: #7aa2d6;
  --primary-foreground: #101820;
  --ring: #7aa2d6;
  --radius: 0.5rem;
}
```

## Referencias

- `references/components.md` — catálogo de todos los componentes exportados, agrupados.
- Ficha de cada componente con anatomía, ejemplos y props: `https://caeher.github.io/caeher-ui/components/<slug>` (p. ej. `text-field`, `data-table`, `ai-prompt-input`).
