export default function BarraNav() {
    return(
        <nav className="flex justify-around  items-center 
        ">
            <ul className="flex gap-2 flex-wrap mt-2">
                <li><a className= "border-1 rounded-2xl p-2"href="/licores" target="_blank">Licores </a></li>
                <li><a className= "border-1 rounded-2xl p-2"href="/Vinos" target="_blank">Vinos</a></li>
                <li><a className= "border-1 rounded-2xl p-2"href="/bebidas" target="_blank">Bebidas</a></li>
                <li><a className= "border-1 rounded-2xl p-2"href="/cocteleria" target="_blank">Cocteleria</a></li>
                <li><a className= "border-1 rounded-2xl p-2"href="/cervezas" target="_blank">Cervezas</a></li>
                <li><a className= "border-1 rounded-2xl p-2"href="/cigarreria" target="_blank">Cigarreria</a></li>
                <li><a className= " border-1 rounded-2xl p-2"href="/snacks y dulceria" target="_blank">Snacks y dulceria</a></li>
                <li><a className= "border-1 rounded-2xl p-2"href="/otros" target="_blank">Otros</a></li>
                <li><a className= "border-1 rounded-2xl p-2"href="/ofertas"target="_blank">Ofertas</a></li>  
            </ul>
        </nav>
    );
    };