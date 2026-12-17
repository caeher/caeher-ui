import * as React from "react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react"
import * as UI from "../src"
import {
  ActionPanel, AnnouncementBar, BentoCard, BentoGrid, Button, CartLineItem, CategoryTile, ContentCard, CtaPanel, FaqList, FeatureGrid,
  FormSection, GridList, HeroAnnouncement, HeroSection, LogoCloud, MarketingFooter, MarketingHeading, MarketingSection, MarketingStats,
  NewsletterForm, OrderSummary, Price, PricingTiers, ProductCard, ProductFrame, ProductGrid, QuantityStepper, RatingStars, StackedList,
  TeamGrid, TestimonialGrid, TestimonialHighlight, formatMoney, type PricingTier,
} from "../src"

afterEach(cleanup)

describe("exportaciones de marketing, aplicación y comercio", () => {
  it("expone los componentes nuevos desde el índice", () => {
    const names = [
      "MarketingSection", "MarketingHeading", "HeroSection", "HeroAnnouncement", "ProductFrame", "FeatureGrid", "BentoGrid", "BentoCard",
      "CtaPanel", "MarketingStats", "TestimonialHighlight", "TestimonialGrid", "LogoCloud", "NewsletterForm", "FaqList", "TeamGrid",
      "PricingTiers", "MarketingFooter", "AnnouncementBar", "ContentCard", "StackedList", "FormSection", "ActionPanel", "GridList",
      "Price", "RatingStars", "QuantityStepper", "ProductCard", "ProductGrid", "CategoryTile", "CartLineItem", "OrderSummary", "formatMoney",
    ]
    for (const name of names) expect(UI[name as keyof typeof UI], name).toBeDefined()
  })
})

describe("marketing", () => {
  it("MarketingSection y MarketingHeading respetan tono, nivel y eyebrow", () => {
    const { container } = render(
      <MarketingSection tone="brand">
        <MarketingHeading as="h3" eyebrow="Plataforma" title="Una base" description="Texto" actions={<Button>Ir</Button>} align="center" />
      </MarketingSection>
    )
    expect(container.querySelector('[data-slot="marketing-section"]')?.getAttribute("data-tone")).toBe("brand")
    expect(screen.getByRole("heading", { level: 3, name: "Una base" })).toBeTruthy()
    expect(container.querySelector('[data-slot="eyebrow"]')?.textContent).toBe("Plataforma")
  })

  it("HeroSection usa h1 y muestra anuncio, media y nota", () => {
    render(
      <HeroSection
        layout="centered"
        announcement={<HeroAnnouncement href="#v" label="Nuevo">Novedades</HeroAnnouncement>}
        title="Titular"
        footnote="Sin tarjeta"
        media={<ProductFrame title="app.caeher.dev"><p>captura</p></ProductFrame>}
      />
    )
    expect(screen.getByRole("heading", { level: 1, name: "Titular" })).toBeTruthy()
    expect(screen.getByRole("link", { name: /Nuevo.*Novedades/ })).toBeTruthy()
    expect(screen.getByText("app.caeher.dev")).toBeTruthy()
    expect(screen.getByText("Sin tarjeta")).toBeTruthy()
  })

  it("FeatureGrid, BentoGrid y BentoCard pintan sus elementos", () => {
    const { container } = render(
      <>
        <FeatureGrid variant="card" items={[{ title: "Flujos", description: "A medida", href: "#f" }, { title: "Firma", description: "Digital" }]} />
        <BentoGrid><BentoCard span={4} rows={2} title="Analítica" eyebrow="Datos" /></BentoGrid>
      </>
    )
    expect(container.querySelector('[data-slot="feature-grid"]')?.getAttribute("data-variant")).toBe("card")
    expect(screen.getByRole("link", { name: /Saber más/ }).getAttribute("href")).toBe("#f")
    expect(container.querySelector('[data-slot="bento-card"]')?.className).toContain("@3xl:col-span-4")
  })

  it("PricingTiers alterna el ciclo de facturación", () => {
    const tiers: PricingTier[] = [
      { id: "basico", name: "Básico", price: { monthly: 0, yearly: 0 }, features: ["5 personas"], cta: <Button>Empezar</Button> },
      { id: "pro", name: "Pro", price: { monthly: 20, yearly: 200 }, features: ["Todo"], cta: <Button>Probar</Button>, highlighted: true, badge: "Popular" },
      { id: "a-medida", name: "Empresa", price: { monthly: "A medida" }, features: ["SSO"], cta: <Button>Hablar</Button> },
    ]
    const onBillingChange = vi.fn()
    render(<PricingTiers tiers={tiers} onBillingChange={onBillingChange} />)
    const yearly = screen.getByRole("radio", { name: /Anual/ })
    expect(screen.getByRole("radio", { name: "Mensual" }).getAttribute("aria-checked")).toBe("true")
    fireEvent.click(yearly)
    expect(yearly.getAttribute("aria-checked")).toBe("true")
    expect(onBillingChange).toHaveBeenCalledWith("yearly")
    const pro = screen.getByRole("region", { name: "Pro" })
    expect(pro.getAttribute("data-highlighted")).toBe("true")
    expect(within(pro).getByText(/\/año/)).toBeTruthy()
    expect(screen.getByText("A medida")).toBeTruthy()
  })

  it("NewsletterForm envía el correo y confirma", async () => {
    const onSubscribe = vi.fn().mockResolvedValue(undefined)
    render(<NewsletterForm onSubscribe={onSubscribe} note="Sin spam" />)
    expect(screen.getByRole("status").textContent).toBe("Sin spam")
    fireEvent.change(screen.getByLabelText("Correo electrónico"), { target: { value: "ana@example.com" } })
    fireEvent.submit(screen.getByRole("button", { name: "Suscribirme" }).closest("form")!)
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("Revisa tu correo"))
    expect(onSubscribe).toHaveBeenCalledWith("ana@example.com")
  })

  it("FaqList, testimonios, equipo, logos, cifras, CTA, pie y aviso", () => {
    const onDismiss = vi.fn()
    const { container } = render(
      <>
        <FaqList variant="columns" items={[{ question: "¿Puedo cancelar?", answer: "Sí." }]} />
        <FaqList items={[{ question: "¿Hay descuento?", answer: "Sí, 40 %." }]} />
        <TestimonialHighlight quote="Muy útil" name="Ana Beltrán" role="Producto" />
        <TestimonialGrid items={[{ quote: "Rápido", name: "Diego Ramos" }]} />
        <TeamGrid members={[{ name: "Marta Solís", role: "UX", links: [{ label: "Correo", href: "mailto:m@example.com", icon: <span>@</span> }] }]} />
        <LogoCloud title="Confían en nosotros" items={[{ name: "Norte" }, { name: "Sur" }]} />
        <MarketingStats items={[{ value: "98 %", label: "Satisfacción" }]} />
        <CtaPanel title="¿Empezamos?" actions={<Button>Crear</Button>} />
        <MarketingFooter brand="Caeher" columns={[{ title: "Producto", links: [{ label: "Precios", href: "#precios" }] }]} bottom="© 2026" />
        <AnnouncementBar onDismiss={onDismiss}>Jornada 2027</AnnouncementBar>
      </>
    )
    expect(screen.getByText("¿Puedo cancelar?").tagName).toBe("DT")
    expect(screen.getByRole("button", { name: "¿Hay descuento?" })).toBeTruthy()
    expect(screen.getAllByText("AB").length).toBeGreaterThan(0)
    expect(screen.getByRole("link", { name: "Correo de Marta Solís" })).toBeTruthy()
    expect(screen.getByText("Satisfacción").tagName).toBe("DT")
    expect(container.querySelector('[data-slot="cta-panel"]')?.getAttribute("data-tone")).toBe("brand")
    expect(screen.getByRole("navigation", { name: "Producto" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Cerrar aviso" }))
    expect(onDismiss).toHaveBeenCalled()
  })
})

describe("aplicación", () => {
  it("ContentCard, StackedList, FormSection, ActionPanel y GridList", () => {
    const { container } = render(
      <>
        <ContentCard title="Miembros" description="Con acceso" actions={<Button>Invitar</Button>} footer={<span>pie</span>}>
          <StackedList items={[{ id: "1", title: "Lucía", avatarFallback: "LP", href: "#lucia", meta: "Activa" }, { id: "2", title: "Acta.pdf", icon: <span>i</span> }]} />
        </ContentCard>
        <FormSection title="Perfil" description="Visible para todos"><input aria-label="Nombre" /></FormSection>
        <ActionPanel tone="danger" title="Eliminar" action={<Button variant="destructive">Eliminar espacio</Button>} />
        <GridList items={[{ id: "a", mark: "PS", title: "Proyección", href: "#ps" }]} />
      </>
    )
    expect(screen.getByRole("region", { name: "Miembros" })).toBeTruthy()
    expect(screen.getByRole("link", { name: /Lucía/ }).getAttribute("href")).toBe("#lucia")
    expect(screen.getByRole("region", { name: "Perfil" })).toBeTruthy()
    expect(container.querySelector('[data-slot="action-panel"]')?.getAttribute("data-tone")).toBe("danger")
    expect(screen.getByRole("link", { name: "Proyección" })).toBeTruthy()
  })
})

describe("comercio", () => {
  it("formatMoney y Price con precio anterior", () => {
    expect(formatMoney(12, "USD", "en")).toBe("$12.00")
    render(<Price amount={32} compareAt={40} locale="en" />)
    expect(screen.getByText("Antes")).toBeTruthy()
    expect(document.querySelector('[data-slot="price"]')?.getAttribute("data-sale")).toBe("true")
  })

  it("RatingStars anuncia la valoración", () => {
    render(<RatingStars value={4.6} count={82} />)
    expect(screen.getByRole("img", { name: "4.6 de 5 estrellas" })).toBeTruthy()
    expect(screen.getByText("(82)")).toBeTruthy()
  })

  it("QuantityStepper respeta los límites", () => {
    function Harness() {
      const [value, setValue] = React.useState(1)
      return <QuantityStepper value={value} onChange={setValue} max={2} label="Taza" />
    }
    render(<Harness />)
    const minus = screen.getByRole("button", { name: "Quitar uno de Taza" }) as HTMLButtonElement
    const plus = screen.getByRole("button", { name: "Añadir uno de Taza" }) as HTMLButtonElement
    expect(minus.disabled).toBe(true)
    fireEvent.click(plus)
    expect((screen.getByLabelText("Cantidad de Taza") as HTMLInputElement).value).toBe("2")
    expect(plus.disabled).toBe(true)
  })

  it("ProductCard, ProductGrid, CategoryTile, CartLineItem y OrderSummary", () => {
    const onRemove = vi.fn()
    render(
      <>
        <ProductGrid columns={3}>
          <ProductCard product={{ id: "1", name: "Sudadera", price: 32, rating: 4, reviews: 3, href: "#s", badge: "Nuevo" }} action={<Button>Añadir</Button>} />
        </ProductGrid>
        <CategoryTile href="#ropa" title="Ropa" description="Sudaderas" />
        <ul><CartLineItem product={{ name: "Mochila", price: 40 }} quantity={2} onQuantityChange={() => {}} onRemove={onRemove} locale="en" /></ul>
        <OrderSummary lines={[{ label: "Subtotal", amount: 100 }, { label: "Cupón", amount: 10, discount: true }]} locale="en" />
      </>
    )
    expect(screen.getByRole("article")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Sudadera" }).getAttribute("href")).toBe("#s")
    expect(screen.getByRole("link", { name: /Ropa/ }).getAttribute("href")).toBe("#ropa")
    expect(screen.getByText("$90.00")).toBeTruthy()
    expect(screen.getByText("$80.00")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /^Quitar\s*Mochila$/ }))
    expect(onRemove).toHaveBeenCalled()
    expect(screen.getByRole("region", { name: "Resumen del pedido" })).toBeTruthy()
  })
})
