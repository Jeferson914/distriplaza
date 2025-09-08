// App.jsx
import Navbar from "./components/Header"
import Hero from "./components/Hero"
import ProductGrid from "./components/ProductGrid"
import Promotions from "./components/Promotions"
import About from "./components/About"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import BarraNav from "./components/NavBar"

export default function App() {
  return (
    <div className="bg-gray-50 text-gray-900">
      <Navbar />
      <BarraNav/>
      <Hero />
      <ProductGrid />
      <Promotions />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}
