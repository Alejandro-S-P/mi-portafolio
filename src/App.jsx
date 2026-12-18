import Navbar from "./components/Navbar";

function App () {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <main className="p-10">
        <h2 className="text-4xl font-bold">Bienvenido a mi espacio</h2>
        <p className="mt-4 text-gray-400">Esta sera mi web personal.</p>
      </main>
    </div>
  )
}

export default App