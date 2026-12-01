import loginCode from "../content/blocks/login.tsx?raw"
import dashboardCode from "../content/blocks/dashboard.tsx?raw"
import settingsCode from "../content/blocks/settings.tsx?raw"
import pricingCode from "../content/blocks/pricing.tsx?raw"
import heroCode from "../content/blocks/hero.tsx?raw"
import chatCode from "../content/blocks/chat.tsx?raw"
import LoginBlock from "../content/blocks/login"
import DashboardBlock from "../content/blocks/dashboard"
import SettingsBlock from "../content/blocks/settings"
import PricingBlock from "../content/blocks/pricing"
import HeroBlock from "../content/blocks/hero"
import ChatBlock from "../content/blocks/chat"
import { ComponentPreview } from "../components/ComponentPreview"
import { DocSection } from "../components/DocSection"
import { PageFooter } from "../components/PageFooter"
import { PageHeader } from "../components/PageHeader"
import { BlockPreview } from "../components/BlockPreview"

const BLOCKS = [
  { title: "Login", Component: LoginBlock, code: loginCode },
  { title: "Dashboard", Component: DashboardBlock, code: dashboardCode },
  { title: "Ajustes", Component: SettingsBlock, code: settingsCode },
  { title: "Pricing", Component: PricingBlock, code: pricingCode },
  { title: "Hero", Component: HeroBlock, code: heroCode },
  { title: "Chat IA", Component: ChatBlock, code: chatCode },
]

export function BlocksPage() {
  return (
    <article>
      <PageHeader
        eyebrow="Catálogo"
        title="Bloques"
        description="Composiciones completas listas para adaptar: inicio de sesión, paneles, ajustes, precios, páginas de presentación y chat con IA."
        status="beta"
      />
      {BLOCKS.map(({ title, Component, code }) => (
        <DocSection key={title} title={title}>
          <ComponentPreview code={code} align="start" background="plain" minHeight={440} resettable={false}>
            <BlockPreview title={title}>
              <Component />
            </BlockPreview>
          </ComponentPreview>
        </DocSection>
      ))}
      <PageFooter title="Bloques" sourcePath="docs-app/src/pages/BlocksPage.tsx" />
    </article>
  )
}
