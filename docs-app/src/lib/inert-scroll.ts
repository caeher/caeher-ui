/**
 * Las miniaturas del catálogo montan demos reales dentro de un contenedor `inert`.
 * Algunas (p. ej. `Command`, vía cmdk) llaman a `scrollIntoView` al montarse y
 * arrastrarían la página entera; el contenido inerte no debe mover el scroll.
 */
export function ignoreInertScroll() {
  const scrollIntoView = Element.prototype.scrollIntoView
  Element.prototype.scrollIntoView = function (this: Element, ...args) {
    if (this.closest("[inert]")) return
    return scrollIntoView.apply(this, args)
  }
}
