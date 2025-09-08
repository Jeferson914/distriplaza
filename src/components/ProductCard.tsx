type ProductCardProps = {
  image: string
  name: string
  price: string | number
}

export default function ProductCard({ image, name, price }: ProductCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img src={image} alt={name} className="w-full h-40 object-cover rounded" />
      <h3 className="mt-2 text-lg font-semibold">{name}</h3>
      <p className="text-red-600 font-bold">{price}</p>
    </div>
  )
}
