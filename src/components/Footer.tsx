// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 px-6 mt-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo o nombre */}
        <h2 className="text-xl font-bold">Distribuidora XYZ</h2>

        {/* Links rápidos */}
        <ul className="flex gap-6 text-gray-300">
          <li><a href="#productos" className="hover:text-red-400">Productos</a></li>
          <li><a href="#promociones" className="hover:text-red-400">Promociones</a></li>
          <li><a href="#nosotros" className="hover:text-red-400">Nosotros</a></li>
          <li><a href="#contacto" className="hover:text-red-400">Contacto</a></li>
        </ul>

        {/* Redes sociales */}
        <div className="flex gap-4">
          <a href="https://facebook.com" target="_blank" className="hover:text-red-400">📘</a>
          <a href="https://instagram.com" target="_blank" className="hover:text-red-400">📸</a>
          <a href="https://wa.me/573001234567" target="_blank" className="hover:text-red-400">💬</a>
        </div>
      </div>

      {/* Derechos reservados */}
      <div className="mt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Distribuidora XYZ — Todos los derechos reservados.
      </div>
    </footer>
  )
}
