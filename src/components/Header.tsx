// src/components/Navbar.js
import { CiShoppingCart } from "react-icons/ci";


export default function Header() {
  return (
    <nav className="flex flex-row justify-between bg-white">
      
      <ul className="flex flex-row space-x-3 items-center m-2">
        <li className="border-2 rounded-2xl p-2 m-1"><a href="#nosotros">Quienes Somos</a></li>
        <li className="border-2 rounded-2xl p-2 m-1"><a href="#contacto">Contactanos</a></li>
      </ul>

      <a href="/">
      <img src="images/logo-header.webp" alt= "Logo de distiplaza"className="w-40 mt-5 "/>
      </a>

      <a href="#/shopping"><CiShoppingCart className=" h-12 w-12 border-2 items-center  m-5 rounded-2xl bg-green-300 p-1 "/></a>

      
    </nav>
  )
}