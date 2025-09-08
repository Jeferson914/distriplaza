// src/components/Promotions.jsx
import ProductCard from "./ProductCard"

export default function Promotions() {
  const promos = [
    {
      id: 1,
      name: "Combo Aguardiente Antioqueño + Gaseosa",
      price: "$65.000 COP",
      image: "/assets/combo1.jpg",
    },
    {
      id: 2,
      name: "2 Botellas de Vino + Copa Gratis",
      price: "$85.000 COP",
      image: "/assets/combo2.jpg",
    },
    {
      id: 3,
      name: "Pack Cervezas Nacionales (12 und)",
      price: "$40.000 COP",
      image: "/assets/combo3.jpg",
    },
  ]

  return (
    <section id="promociones" className="py-12 px-6 bg-red-50">
      <h2 className="text-3xl font-bold text-center mb-8 text-red-700">
        Promociones Especiales
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {promos.map((promo) => (
          <ProductCard
            key={promo.id}
            image={promo.image}
            name={promo.name}
            price={promo.price}
          />
        ))}
      </div>
    </section>
  )
}
