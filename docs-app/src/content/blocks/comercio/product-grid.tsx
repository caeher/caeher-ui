import { BookOpenIcon, CoffeeIcon, HeadphonesIcon, NotebookPenIcon, ShirtIcon, StickerIcon } from "lucide-react"
import { Button, MarketingHeading, ProductCard, ProductGrid, type Product } from "@caeher/ui"

const icon = "size-12 stroke-1"
const products: Product[] = [
  { id: "1", name: "Sudadera Caeher", subtitle: "Grafito", price: 42, rating: 4.6, reviews: 82, placeholder: <ShirtIcon className={icon} />, href: "#sudadera", badge: "Nuevo" },
  { id: "2", name: "Auriculares de estudio", subtitle: "Arena", price: 89, compareAt: 119, rating: 4.8, reviews: 41, placeholder: <HeadphonesIcon className={icon} />, href: "#auriculares", badge: "−25 %" },
  { id: "3", name: "Taza de cerámica", subtitle: "350 ml", price: 16, rating: 4.2, reviews: 17, placeholder: <CoffeeIcon className={icon} />, href: "#taza" },
  { id: "4", name: "Cuaderno punteado", subtitle: "A5 · 160 páginas", price: 12.5, rating: 4.9, reviews: 120, placeholder: <NotebookPenIcon className={icon} />, href: "#cuaderno" },
  { id: "5", name: "Pack de pegatinas", subtitle: "Edición tokens", price: 6, placeholder: <StickerIcon className={icon} />, href: "#pegatinas" },
  { id: "6", name: "Guía de sistemas de diseño", subtitle: "Tapa blanda", price: 24, rating: 4.4, reviews: 9, placeholder: <BookOpenIcon className={icon} />, href: "#guia" },
]

export default function ShopProductGridBlock() {
  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid gap-8 p-5 @2xl:p-8">
        <MarketingHeading eyebrow="Tienda" title="Lo más pedido este mes" />
        <ProductGrid columns={3}>
          {products.map((product) => <ProductCard key={product.id} product={product} action={<Button variant="outline" size="sm" className="w-full">Añadir al carrito<span className="sr-only">: {product.name}</span></Button>} />)}
        </ProductGrid>
      </div>
    </div>
  )
}
