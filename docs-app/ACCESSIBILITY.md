# Accesibilidad

La documentación se comprueba con axe en las rutas de inicio, guías, catálogo, detalle de componente y bloques. Los
tests cubren WCAG 2.1 A/AA en los temas claro y oscuro. El tema «sistema» selecciona una de esas mismas dos paletas según
la preferencia del dispositivo.

El contraste se valida desde los tokens CSS que usan el texto principal, texto secundario, texto suave, texto tenue,
etiquetas y botones. Cada par alcanza al menos 4.5:1, el mínimo WCAG AA para texto normal. axe no calcula contraste en
jsdom porque no dispone de layout ni colores pintados; por eso la prueba de contraste lee directamente ambas paletas.
