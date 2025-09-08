// src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-[url('/images/rasta.jpg')] bg-cover bg-center mt-4 text-white">
      
      {/* Título principal */}
      <h2 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg">
        Licores y Bebidas Premium
      </h2>

      {/* Subtítulo */}
      <p className="mt-4 text-lg md:text-xl max-w-2xl drop-shadow">
        Somos tu distribuidora de confianza en la ciudad. Entregas rápidas, precios justos y la mejor atención.
      </p>

      {/* Botones de acción */}
      <div className="mt-6 flex gap-4">
        <a
          href="#productos"
          className="bg-red-600 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-red-500"
        >
          Ver Catálogo
        </a>
        <a
          href="https://wa.me/573001234567"
          target="_blank"
          className="bg-white text-black px-6 py-3 rounded-lg text-lg font-semibold hover:bg-gray-200"
        >
          Pedir por WhatsApp
        </a>
      </div>
    </section>
  )
}
