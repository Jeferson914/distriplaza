// src/components/About.jsx
export default function About() {
  return (
    <section id="nosotros" className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Imagen ilustrativa */}
        <img
          src="/assets/about.jpg"
          alt="Distribuidora de licores"
          className="rounded-2xl shadow-lg"
        />

        {/* Texto */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Sobre Nosotros</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            En <span className="font-semibold">Distribuidora XYZ</span> llevamos más de 10 años ofreciendo 
            los mejores licores, cervezas y bebidas a nuestros clientes. 
            Nos caracterizamos por la calidad de nuestros productos, precios competitivos 
            y un servicio rápido y confiable.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Atendemos tanto a clientes individuales como a bares, restaurantes y eventos. 
            Nuestro compromiso es ser tu aliadoc de confianza en cada celebración.
          </p>

          <a
            href="#contacto"
            className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-500"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </section>
  )
}
