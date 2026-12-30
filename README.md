# @caeher/ui

Librería de componentes React del design system **Caeher**, construida sobre **shadcn/ui** (Radix + Tailwind v4 + cva), con tema oscuro y variantes propias.

**Documentación (catálogo vivo):** [https://caeher.github.io/caeher-ui/](https://caeher.github.io/caeher-ui/)

## Instalación

```bash
npm i @caeher/ui react react-dom
```

Requiere React 19.

## Uso rápido (sin Tailwind en tu proyecto)

```tsx
import "@caeher/ui/styles.css"
import { Button, Badge, Card, CardHeader, CardTitle } from "@caeher/ui"

export default function App() {
  return (
    <Card>
      <CardHeader><CardTitle>Hola</CardTitle></CardHeader>
      <Button>Enviar</Button> <Badge variant="gold">nuevo</Badge>
    </Card>
  )
}
```

## Con Tailwind v4 en tu proyecto

```css
@import "tailwindcss";
@import "@caeher/ui/theme.css";
@source "../node_modules/@caeher/ui/dist";
```

`theme.css` contiene solo los tokens (colores shadcn, radios, fuentes, keyframes).

## Variantes propias

- `Button`: `variant` = default | primary | secondary | outline | ghost | destructive | link; `size` = default | xs | sm | md | lg | icon*; `shape` = pill (por defecto) | rounded.
- `Badge`: default | secondary | outline | solid | gold | pill | mono | destructive.
- `Alert`: default | info | success | warning | destructive.

## Qué incluye

- Todo shadcn/ui (new-york): formularios, navegación, superposiciones, tabla, calendario, gráficas (`ChartContainer` + recharts), sidebar, etc.
- Portafolio: `Logo`, `Eyebrow`, `SectionHeading`, `ProjectCard`, `PrincipleCard`, `SkillGroup`, `NavBar`, `CodeWindow`.
- Movimiento: `Presence`, `Reveal`, `Stagger`, `Marquee`.
- `DataTable` (TanStack Table v8), `DatePicker`, tipografía.
- Marketing: `MarketingSection`, `MarketingHeading`, `HeroSection`, `HeroAnnouncement`, `ProductFrame`, `FeatureGrid`, `BentoGrid`, `BentoCard`, `CtaPanel`, `MarketingStats`, `TestimonialHighlight`, `TestimonialGrid`, `LogoCloud`, `NewsletterForm`, `FaqList`, `TeamGrid`, `PricingTiers`, `MarketingFooter`, `AnnouncementBar`.
- Aplicación: `ContentCard`, `StackedList`, `FormSection`, `ActionPanel`, `GridList`.
- Comercio: `Price`, `RatingStars`, `QuantityStepper`, `ProductCard`, `ProductGrid`, `CategoryTile`, `CartLineItem`, `OrderSummary` y `formatMoney`.
- IA (capa visual, sin SDK): `AiMessage`, `AiConversation`, `AiPromptInput`, `AiReasoning`, `AiTool`, `AiSources`, `AiCitation`, `AiCodeBlock`, `AiPlan`, `AiConfirmation`, `AiSuggestions`, `AiActions`, `AiBranch`, `AiAttachment`, `AiModelSelector`, `AiContext`, `AiLoader`. Hooks: `useStreamText`, `useControllableState`.

## UI Blocks

La documentación incluye [bloques](https://caeher.github.io/caeher-ui/blocks) listos para copiar y adaptar, ordenados por grupo: **marketing** (hero, prestaciones, bento, cifras, opiniones, equipo, precios y comparativa, FAQ y boletín, blog, contacto, CTA, pie), **autenticación** (login, registro, verificación, recuperar contraseña), **paneles** (dashboard, analítica, tabla de clientes, tablero de tareas), **aplicación** (listas, proyectos, ficha de detalle, avisos, ajustes, formularios, asistente de alta, estados vacíos), **comercio** (productos, categorías, vista rápida, carrito, pago, seguimiento) e **IA** (inicio del asistente, chat, agente con herramientas).

## Skill para agentes de IA

Instala en tu repositorio una skill que enseña a agentes como Claude Code a usar la librería correctamente:

```bash
npx @caeher/ui skill                                   # copia en skills/caeher-ui
npx @caeher/ui skill --dir .claude/skills/caeher-ui    # otra carpeta
npx @caeher/ui skill --force                           # actualiza una existente
```

Ver la [guía de la skill](https://caeher.github.io/caeher-ui/docs/skill).

## Campos de formulario

Consulta la [guía de formularios](https://caeher.github.io/caeher-ui/docs/forms) para ver los campos, sus props comunes, el comportamiento accesible y cómo integrar controles personalizados.

## Desarrollo

```bash
npm install
npm run dev        # playground (desarrollo de la librería)
npm run dev:docs   # app de documentación (docs-app/)
npm run build:docs # sitio estático para GitHub Pages
npm run preview:docs
npm run docs:api   # regenera las tablas de props (API Reference) desde dist/index.d.ts
npm run typecheck
npm test
npm run build      # dist/ con ES modules, d.ts, styles.css y theme.css
```

## Publicación y versiones

El paquete se publica en npm como **@caeher/ui** (scope público). La carpeta `dist/` no se versiona en git: se genera en `prepack` al hacer `npm publish`.

### Primera vez (por máquina y cuenta)

1. Cuenta en [npmjs.com](https://www.npmjs.com/) con **2FA** en modo *Authorization and publishing* (`npm profile get` debe mostrar `two-factor auth: auth-and-writes`).
2. Iniciar sesión en la CLI: `npm login` o `npm login --auth-type=web` (evita tokens antiguos en `~/.npmrc` que provocan **403** al publicar).
3. Crear la organización **@caeher** en npm (o confirmar permiso de publish en ese scope).
4. Revisar el tarball sin publicar: `npm run pack:check`.
5. Publicar con OTP de tu app 2FA: `npm run publish:npm -- --otp=123456` (sustituye el código; obligatorio con 2FA *auth-and-writes*).

### CI (GitHub Actions)

1. En npm: **Access Tokens** → **Granular Access Token** con permiso **Read and write** sobre el paquete u org `@caeher`, tipo apto para publicación en CI (Automation).
2. En el repo: secret `NPM_TOKEN` con ese token.
3. Disparar el workflow [.github/workflows/npm-publish.yml](.github/workflows/npm-publish.yml) manualmente o al publicar un GitHub Release.

### Cada release

1. Commits en formato [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, etc.; ver [.gitmessage](.gitmessage)).
2. Subir versión y actualizar `CHANGELOG.md`:
   - `npm run release:patch` | `release:minor` | `release:major`
   - o `npm run release` (bump según commits desde el último tag).
3. Push con tags: `git push --follow-tags origin main` (ajusta la rama si usas otra).
4. `npm run publish:npm -- --otp=<código-2fa>` — ejecuta `prepack` (build, tests, typecheck) y luego sube al registry.

Si la versión `0.2.0` ya tiene tag en git y no quieres republicarla, haz un `release:patch` antes del primer publish para publicar `0.2.1`.
