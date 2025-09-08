// src/components/Contact.jsx
export default function Contact() {
  return (
    <section id="contacto" className="py-16 px-6 bg-gray-100">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Información de contacto */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Contáctanos</h2>
          <p className="text-gray-700 mb-6">
            Estamos aquí para atenderte. Puedes escribirnos por WhatsApp,
            llamarnos o dejarnos un mensaje con el formulario.
          </p>

          <ul className="space-y-4">
            <li>
              📍 <span className="font-semibold">Dirección:</span> Calle 123 #45-67, Medellín, Colombia
            </li>
            <li>
              📞 <span className="font-semibold">Teléfono:</span> +57 300 123 4567
            </li>
            <li>
              💬 <a
                href="https://wa.me/573001234567"
                target="_blank"
                className="text-red-600 font-semibold hover:underline"
              >
                Escríbenos por WhatsApp
              </a>
            </li>
          </ul>
        </div>

        {/* Formulario de contacto */}
        <form className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
          <div>
            <label className="block font-semibold mb-1">Nombre</label>
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Correo</label>
            <input
              type="email"
              placeholder="tu@email.com"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Mensaje</label>
            <textarea
              rows={4}
              placeholder="Escribe tu mensaje..."
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-500"
          >
            Enviar Mensaje
          </button>
        </form>
      </div>
    </section>
  )
}
