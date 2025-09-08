import ProductCard from "./ProductCard"

type Product = {
  image: string
  name: string
  price: string | number
}

export default function ProductGrid() {
  const products: Product[] = [
    {
      image: "images/walker.jpg",
      name: "Whisky Johnnie Walker",
      price: "$120.000",
    },
    {
      image: "images/ronMedellin.webp" ,
      name: "Ron Medellín",
      price: "$85.000",
    },
    {
      image: "images/club.webp",
      name: "Cerveza Club Colombia",
      price: "$4.500",
    },
  ]

  return (
    <section id="productos" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-8">Nuestro Catálogo</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              image={product.image}
              name={product.name}
              price={product.price}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

