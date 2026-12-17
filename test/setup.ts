// jsdom no incluye estas APIs que usan Radix, recharts y embla
class RO { observe() {} unobserve() {} disconnect() {} }
globalThis.ResizeObserver ??= RO as unknown as typeof ResizeObserver
class IO { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } root = null; rootMargin = ""; thresholds = [] }
globalThis.IntersectionObserver ??= IO as unknown as typeof IntersectionObserver
window.matchMedia ??= ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null, dispatchEvent: () => false })) as unknown as typeof window.matchMedia
Element.prototype.scrollIntoView ??= () => {}
Element.prototype.hasPointerCapture ??= () => false

// jsdom expone estas APIs, pero sus implementaciones solo emiten errores.
window.scrollTo = () => {}
// Sin motor de canvas, los efectos decorativos usan su alternativa sin contexto.
HTMLCanvasElement.prototype.getContext = () => null
