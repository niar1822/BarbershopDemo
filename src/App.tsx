import Header from './components/Header'
import Hero from './components/Hero'
import Servicios from './components/Servicios'
import Galeria from './components/Galeria'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import './components/sections.css'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicios />
        <Galeria />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App