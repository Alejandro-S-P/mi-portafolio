import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Footer from "./components/Footer";

function App () {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />
      <main className="flex-grow p-10 max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-8">Bienvenido a mi espacio</h1>

        <Section title="Sobre mí">
          <p>Estudiante de DAM con foco en ciberseguridad. Apasionado por la tecnología y la cultura japonesa.</p>
        </Section>

        <Section title="Proyectos">
          <p>Aquí mostraré mis futuros proyectos de seguridad y desarrollo.</p>
        </Section>
      </main>
      <Footer />
    </div>
  )
}

export default App