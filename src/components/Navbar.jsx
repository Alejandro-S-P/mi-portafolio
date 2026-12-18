export default function Navbar() {
    return (
        <nav className="p-6 bg-gray-900 text-white flex justify-between items-center border-b border-gray-700">
            <h1 className="text-xl font-bold italic">Mi Portafolio</h1>
            <ul className="flex gap-6"> 
                <li className="hover:text-red-500 cursor-pointer transition-colors">Sobre mi</li>
                <li className="hover:text-red-500 cursor-pointer transition-colors">Proyectos</li>
                <li className="hover:text-red-500 cursor-pointer transition-colors">Contacto</li>
            </ul>
        </nav>
    )
}